/*
 * Tests for the website audit (netlify/audit). Run: node --test tests/
 * No network: PageSpeed, the page fetch, the AI and the webhook are stubbed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { normalizeUrl, isPublicIp, fetchPage, UnsafeUrlError } from '../netlify/audit/safe-fetch.mjs';
import { checkHtml } from '../netlify/audit/html-checks.mjs';
import { summarizeLighthouse } from '../netlify/audit/pagespeed.mjs';
import { buildFindings, PLANS } from '../netlify/audit/findings.mjs';
import { runAudit } from '../netlify/audit/pipeline.mjs';
import { prepareAudit, FormError } from '../netlify/audit/start.mjs';
import { memoryStore } from '../netlify/audit/store.mjs';
import { takeAuditSlot, takeAiSlot } from '../netlify/audit/limits.mjs';
import { leadCreated, auditReady, sendEvent } from '../netlify/audit/events.mjs';
import { MARKETING_TEXT, INFO_TEXT, MARKETING_VERSION } from '../netlify/audit/consent.mjs';

const NOW = new Date('2026-12-04T12:00:00Z');

/* A Lighthouse result with only the fields the audit reads. */
const lhr = ({ perf = 0.95, seo = 0.92, a11y = 0.9, bp = 1, lcp = 1800, viewport = 1, fonts = 1, errors = 1, https = 1, imgBytes = 0, shot = 'data:image/jpeg;base64,AAAA' } = {}) => ({
  finalDisplayedUrl: 'https://firma.pl/',
  fetchTime: NOW.toISOString(),
  lighthouseVersion: '12.0.0',
  categories: { performance: { score: perf }, seo: { score: seo }, accessibility: { score: a11y }, 'best-practices': { score: bp } },
  audits: {
    'largest-contentful-paint': { numericValue: lcp },
    'first-contentful-paint': { numericValue: 900 },
    'total-blocking-time': { numericValue: 120 },
    'cumulative-layout-shift': { numericValue: 0.02 },
    'total-byte-weight': { numericValue: 2_400_000 },
    viewport: { score: viewport, scoreDisplayMode: 'binary' },
    'font-size': { score: fonts, scoreDisplayMode: 'binary' },
    'errors-in-console': { score: errors, scoreDisplayMode: 'binary' },
    'is-on-https': { score: https, scoreDisplayMode: 'binary' },
    'uses-optimized-images': { details: { overallSavingsBytes: imgBytes } },
    'final-screenshot': { details: { data: shot } },
  },
});

const GOOD_HTML = `<!doctype html><html><head><title>Hydraulik Kielce – Jan Kowalski</title>
<meta name="description" content="Hydraulik w Kielcach, awarie 24h."><meta name="viewport" content="width=device-width, initial-scale=1">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Plumber","name":"Jan"}</script>
<script type="application/ld+json">{"@graph":[{"@type":"LocalBusiness"}]}</script></head>
<body><h1>Hydraulik w Kielcach</h1><a href="tel:+48500600700">500 600 700</a><a href="/kontakt">Kontakt</a>
<form><input type="email" name="email"><textarea></textarea></form><footer>© 2026 Jan</footer></body></html>`;

const OLD_HTML = `<html><head><title>Firma</title><meta name="generator" content="WordPress 5.2"></head>
<body><img src="a.jpg"><p>Zadzwoń: 41 345 67 89</p><footer>Copyright 2014-2019 Firma</footer><script>var x = "tel:999"</script></body></html>`;

const ok = (html, finalUrl = 'https://firma.pl/') => ({ ok: true, status: 200, finalUrl, html });

test('normalizeUrl accepts what people type and rejects the rest', () => {
  assert.equal(normalizeUrl('firma.pl').href, 'https://firma.pl/');
  assert.equal(normalizeUrl(' http://www.firma.pl/oferta#x ').href, 'http://www.firma.pl/oferta');
  for (const bad of ['', 'localhost', 'http://127.0.0.1', 'ftp://firma.pl', 'https://a:b@firma.pl', 'https://firma.pl:8080', 'intranet', 'printer.local', 'https://[::1]/']) {
    assert.throws(() => normalizeUrl(bad), UnsafeUrlError, bad);
  }
});

test('isPublicIp blocks private, loopback and metadata ranges', () => {
  for (const ip of ['10.1.2.3', '127.0.0.1', '169.254.169.254', '172.20.0.1', '192.168.1.1', '100.64.1.1', '::1', 'fd00::1', 'fe80::1', '::ffff:10.0.0.1', '0.0.0.0']) assert.equal(isPublicIp(ip), false, ip);
  for (const ip of ['8.8.8.8', '85.128.1.1', '2a00:1450:4001::1']) assert.equal(isPublicIp(ip), true, ip);
});

test('fetchPage refuses a redirect to a private address', async () => {
  const fakeFetch = async () => new Response(null, { status: 302, headers: { location: 'http://internal.example/admin' } });
  const resolveHost = async (host) => {
    if (host === 'internal.example') throw new UnsafeUrlError('private');
  };
  await assert.rejects(fetchPage('https://firma.pl/', { fetchImpl: fakeFetch, resolveHost }), UnsafeUrlError);
});

test('fetchPage follows a redirect and reads the body', async () => {
  const fakeFetch = async (url) =>
    url === 'http://firma.pl/' ? new Response(null, { status: 301, headers: { location: 'https://firma.pl/' } }) : new Response('<title>x</title>', { status: 200 });
  const page = await fetchPage('http://firma.pl/', { fetchImpl: fakeFetch, resolveHost: async () => {} });
  assert.equal(page.ok, true);
  assert.equal(page.finalUrl, 'https://firma.pl/');
  assert.match(page.html, /<title>x/);
});

test('checkHtml reads contact, meta, schema and footer year', () => {
  const good = checkHtml(GOOD_HTML, { now: NOW });
  assert.equal(good.title, 'Hydraulik Kielce – Jan Kowalski');
  assert.equal(good.hasViewport, true);
  assert.equal(good.telLinks, 1);
  assert.equal(good.contactForms, 1);
  assert.equal(good.hasLocalSchema, true);
  assert.equal(good.copyrightOld, false);
  const old = checkHtml(OLD_HTML, { now: NOW });
  assert.equal(old.hasViewport, false);
  assert.equal(old.telLinks, 0);
  assert.equal(old.phoneInText, '41 345 67 89');
  assert.equal(old.copyrightYear, 2019);
  assert.equal(old.copyrightOld, true);
  assert.equal(old.technology, 'WordPress');
  assert.equal(old.description, '');
});

test('a fast, complete site gets few issues and a care plan or a small fix', () => {
  const f = buildFindings({ page: ok(GOOD_HTML), html: checkHtml(GOOD_HTML, { now: NOW }), psi: summarizeLighthouse(lhr()), ai: { confidence: 'wysoka', business_clear: true, phone_visible: true, contact_button_visible: true, obstruction: false } });
  assert.equal(f.top.length, 0);
  assert.equal(f.plan.id, 'opieka');
  assert.ok(f.score >= 90, `score ${f.score}`);
});

test('an old desktop-only site is steered to a new website', () => {
  const f = buildFindings({ page: ok(OLD_HTML, 'http://firma.pl/'), html: checkHtml(OLD_HTML, { now: NOW }), psi: summarizeLighthouse(lhr({ perf: 0.31, viewport: 0, https: 0, lcp: 9400 })), ai: null });
  const ids = f.top.map((i) => i.id);
  assert.deepEqual(ids.slice(0, 3).sort(), ['no_https', 'no_viewport', 'slow'].sort());
  assert.equal(f.plan.id, 'strona-wizytowka');
  assert.match(f.top.find((i) => i.id === 'slow').detail, /31\/100.*9,4 s/);
  assert.ok(f.other.some((i) => i.id === 'old_copyright' && i.title.includes('2019')));
  assert.ok(f.other.some((i) => i.id === 'phone_not_clickable' && i.detail.includes('41 345 67 89')));
});

test('a mid-speed site with contact gaps fits the 5-hour package', () => {
  const html = checkHtml(GOOD_HTML.replace('<a href="tel:+48500600700">500 600 700</a>', '500 600 700'), { now: NOW });
  const f = buildFindings({ page: ok(''), html, psi: summarizeLighthouse(lhr({ perf: 0.68, lcp: 3900 })), ai: { confidence: 'wysoka', business_clear: false, phone_visible: false, contact_button_visible: false, obstruction: false } });
  assert.equal(f.plan.id, 'pakiet-godzin');
  assert.ok(f.hours <= 5 && f.hours > 1, `hours ${f.hours}`);
  assert.equal(f.top[0].severity, 2);
});

test('a slow site without other big problems gets repair and speed-up', () => {
  const f = buildFindings({ page: ok(GOOD_HTML), html: checkHtml(GOOD_HTML, { now: NOW }), psi: summarizeLighthouse(lhr({ perf: 0.38, lcp: 7100, imgBytes: 1_800_000 })), ai: null });
  assert.equal(f.plan.id, 'naprawa-i-przyspieszenie');
  assert.ok(f.top.some((i) => i.id === 'heavy_images'));
});

test('AI answers with low confidence or a pop-up do not create first-screen problems', () => {
  const base = { page: ok(GOOD_HTML), html: checkHtml(GOOD_HTML, { now: NOW }), psi: summarizeLighthouse(lhr()) };
  const low = buildFindings({ ...base, ai: { confidence: 'niska', business_clear: false, phone_visible: false, contact_button_visible: false, obstruction: false } });
  assert.equal(low.top.length, 0);
  const popup = buildFindings({ ...base, ai: { confidence: 'wysoka', business_clear: false, phone_visible: false, contact_button_visible: false, obstruction: true } });
  assert.deepEqual(popup.top.map((i) => i.id), ['popup_blocks']);
});

test('every report sentence is free of VAT-invoice promises and unfilled placeholders', () => {
  const f = buildFindings({ page: ok(OLD_HTML, 'http://firma.pl/'), html: checkHtml(OLD_HTML, { now: NOW }), psi: summarizeLighthouse(lhr({ perf: 0.2, viewport: 0, fonts: 0, errors: 0, imgBytes: 900_000 })), ai: { confidence: 'wysoka', business_clear: false, phone_visible: false, contact_button_visible: false, obstruction: false } });
  const text = JSON.stringify(f);
  assert.doesNotMatch(text, /faktur|undefined|null|NaN|\[ADRES\]/i);
});

test('runAudit survives a PageSpeed failure and a blocked HTML fetch', async () => {
  const record = { id: 'abcdefghijkl', url: 'firma.pl', created_at: NOW.toISOString() };
  const noPsi = await runAudit(record, { pageSpeed: async () => { throw new Error('quota'); }, getPage: async () => ok(GOOD_HTML), log: {} });
  assert.equal(noPsi.report.status, 'ready');
  assert.equal(noPsi.report.pagespeed, null);
  assert.ok(noPsi.report.notes.some((n) => n.includes('PageSpeed')));
  const blocked = await runAudit(record, { pageSpeed: async () => summarizeLighthouse(lhr()), getPage: async () => ({ ok: false, status: 403, html: '' }), reviewScreen: async () => null, log: {} });
  assert.ok(!blocked.report.top.some((i) => i.id === 'site_down'), 'PageSpeed loaded it, so it is not down');
  const down = await runAudit(record, { pageSpeed: async () => { throw new Error('x'); }, getPage: async () => ({ ok: false, status: 0, error: 'timeout', html: '' }), log: {} });
  assert.equal(down.report.top[0].id, 'site_down');
});

test('runAudit uses the AI only within the daily limit and compares a competitor', async () => {
  let aiCalls = 0;
  const { report } = await runAudit(
    { id: 'abcdefghijkl', url: 'firma.pl', competitor_url: 'konkurent.pl', created_at: NOW.toISOString() },
    {
      pageSpeed: async () => summarizeLighthouse(lhr({ perf: 0.55 })),
      competitorSpeed: async () => summarizeLighthouse(lhr({ perf: 0.88, lcp: 2100 })),
      getPage: async () => ok(GOOD_HTML),
      allowAi: async () => false,
      reviewScreen: async () => { aiCalls += 1; return null; },
      log: {},
    },
  );
  assert.equal(aiCalls, 0);
  assert.deepEqual(report.competitor, { url: 'https://konkurent.pl/', performance: 88, lcpS: 2.1 });
  assert.ok(report.notes.some((n) => n.includes('limit')));
});

test('prepareAudit validates, catches bots and enforces limits', async () => {
  const limits = memoryStore();
  const body = { url: 'firma.pl', email: 'Jan@Firma.PL', consent_marketing: true, elapsed_ms: 9000, utm_source: 'facebook' };
  const rec = await prepareAudit(body, { ip: '1.2.3.4', limits, now: NOW });
  assert.equal(rec.email, 'jan@firma.pl');
  assert.equal(rec.consent_marketing, true);
  assert.equal(rec.attribution.utm_source, 'facebook');
  assert.equal(rec.id.length, 16);
  await assert.rejects(prepareAudit({ ...body, company_site: 'x' }, { limits, now: NOW }), (e) => e instanceof FormError && e.code === 'bot');
  await assert.rejects(prepareAudit({ ...body, elapsed_ms: 500 }, { limits, now: NOW }), (e) => e.code === 'bot');
  await assert.rejects(prepareAudit({ ...body, email: 'nie-mail' }, { limits, now: NOW }), (e) => e.code === 'email');
  await assert.rejects(prepareAudit({ ...body, url: 'http://192.168.0.1' }, { limits, now: NOW }), (e) => e.code === 'url');
  const consentOff = await prepareAudit({ ...body, consent_marketing: 'true' }, { ip: '5.5.5.5', limits, now: NOW });
  assert.equal(consentOff.consent_marketing, false, 'only a real true counts as consent');
  await prepareAudit(body, { ip: '1.2.3.4', limits, now: NOW });
  await prepareAudit(body, { ip: '1.2.3.4', limits, now: NOW });
  await assert.rejects(prepareAudit(body, { ip: '1.2.3.4', limits, now: NOW }), (e) => e.code === 'per_ip' && e.status === 429);
});

test('daily caps for audits and AI', async () => {
  const store = memoryStore();
  const limits = { perIp: 100, daily: 2, ai: 1 };
  assert.equal(await takeAuditSlot(store, 'a', { now: NOW, limits }), null);
  assert.equal(await takeAuditSlot(store, 'b', { now: NOW, limits }), null);
  assert.equal(await takeAuditSlot(store, 'c', { now: NOW, limits }), 'daily');
  assert.equal(await takeAiSlot(store, { now: NOW, limits }), true);
  assert.equal(await takeAiSlot(store, { now: NOW, limits }), false);
});

test('events follow contract v1.1 and record consent correctly', async () => {
  const record = await prepareAudit({ url: 'firma.pl', email: 'a@firma.pl', consent_marketing: false, elapsed_ms: 5000 }, { ip: '1.2.3.4', userAgent: 'UA', now: NOW });
  const created = leadCreated(record, { now: NOW });
  assert.equal(created.contract_version, '1.1');
  assert.equal(created.event_type, 'lead.created');
  assert.equal(created.source, 'site_audit');
  assert.equal(created.producer, 'W2');
  assert.equal(created.consent.service, 'tak');
  assert.equal(created.consent.marketing, 'nie');
  assert.equal(created.consent.ip, '1.2.3.4');
  assert.match(created.occurred_at, /^2026-12-04T13:00:00\+01:00$/);
  const yes = leadCreated({ ...record, consent_marketing: true }, { now: NOW });
  assert.equal(yes.consent.marketing, 'tak');
  assert.equal(yes.consent.text_version, MARKETING_VERSION);
  assert.equal(yes.consent.text_hash, createHash('sha256').update(MARKETING_TEXT).digest('hex'));

  const { report } = await runAudit(record, { pageSpeed: async () => summarizeLighthouse(lhr({ perf: 0.4 })), getPage: async () => ok(OLD_HTML), reviewScreen: async () => null, log: {} });
  const ready = auditReady(record, report, { leadId: 'L-20261204-00001', now: NOW });
  assert.equal(ready.lead_id, 'L-20261204-00001');
  for (const key of ['audit_id', 'audit_url', 'pdf_url', 'score', 'pain_points', 'hours_estimate', 'recommended_package', 'pagespeed_mobile', 'technologia', 'checks']) assert.ok(key in ready.data, key);
  assert.equal(ready.data.pain_points.length, 3);
  assert.equal(ready.data.pain_details[0].tytul, ready.data.pain_points[0]);
  assert.ok(ready.data.pain_details.every((p) => p.skutek && p.wskazowka));
  assert.equal(ready.data.technologia, 'WordPress');
  assert.equal(ready.data.checks.wolna_strona, true);
  assert.match(ready.data.audit_url, /\/raport-audytu\?id=/);
});

test('sendEvent reads lead_id and never throws', async () => {
  const good = await sendEvent({ event_type: 'x' }, { url: 'https://hook.test', fetchImpl: async () => new Response('{"lead_id":"L-1","status":"nowy"}', { status: 200 }), log: {} });
  assert.deepEqual(good, { ok: true, leadId: 'L-1' });
  const text = await sendEvent({ event_type: 'x' }, { url: 'https://hook.test', fetchImpl: async () => new Response('Accepted', { status: 200 }), log: {} });
  assert.deepEqual(text, { ok: true, leadId: null });
  const down = await sendEvent({ event_type: 'x' }, { url: 'https://hook.test', fetchImpl: async () => { throw new Error('down'); }, log: {} });
  assert.deepEqual(down, { ok: false, leadId: null });
});

test('plans and prices in the audit match the price list in src/data/offer.js', async () => {
  const offer = await readFile(new URL('../src/data/offer.js', import.meta.url), 'utf8');
  for (const plan of Object.values(PLANS)) {
    const block = new RegExp(`id: '${plan.id}',\\s*name: '([^']+)',\\s*price: '([^']+)'`).exec(offer);
    assert.ok(block, `plan ${plan.id} missing from offer.js`);
    assert.ok(plan.price.includes(block[2]), `${plan.id}: ${plan.price} vs ${block[2]}`);
  }
});

test('consent texts on the page match the ones recorded in the database', async () => {
  const data = await readFile(new URL('../src/data/audit.js', import.meta.url), 'utf8');
  assert.ok(data.includes(MARKETING_TEXT), 'marketing text differs');
  assert.ok(data.includes(INFO_TEXT), 'info text differs');
  const form = await readFile(new URL('../src/components/AuditForm.jsx', import.meta.url), 'utf8');
  assert.ok(form.includes(INFO_TEXT.replace('Szczegóły: regulamin audytu i polityka prywatności.', 'Szczegóły: ')), 'form info text differs');
  assert.ok(/useState\(false\)/.test(form) && form.includes('checked={marketing}'), 'marketing box must start unticked');
});

test('test runs skip the per-visitor limit and are marked as test leads', async () => {
  const limits = memoryStore();
  const body = { url: 'firma.pl', email: 'a@firma.pl', elapsed_ms: 9000 };
  for (let i = 0; i < 5; i += 1) {
    const rec = await prepareAudit(body, { ip: '9.9.9.9', limits, now: NOW, test: true });
    assert.equal(leadCreated(rec, { now: NOW }).source, 'test');
  }
  const real = await prepareAudit(body, { ip: '9.9.9.9', limits, now: NOW });
  assert.equal(leadCreated(real, { now: NOW }).source, 'site_audit');
});
