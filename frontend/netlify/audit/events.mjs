import { createHash, randomUUID } from 'node:crypto';
import { INFO_TEXT, INFO_VERSION, MARKETING_TEXT, MARKETING_VERSION } from './consent.mjs';

/*
 * Events for the lead database, in the envelope of contract v1.1
 * (/mnt/project-files/pozyskiwanie/w1-kontrakt.md, section 2). W2 sends two:
 *   lead.created  right after the form is sent (source site_audit, with both consents)
 *   audit.ready   when the report is done
 * The report e-mail itself goes out from W1's queue, not from here.
 */
export const CONTRACT_VERSION = '1.1';
export const PRIVACY_VERSION = process.env.PRIVACY_VERSION || 'polityka-v2';
export const WEBHOOK_URL = process.env.AUDIT_WEBHOOK_URL || 'https://hook.eu1.make.com/we5gnbk29ew8kcg4s64vi1xon7ig4pjs';
// Report links point at the site that made them: production, or the deploy preview while testing.
export const SITE_URL = (process.env.CONTEXT && process.env.CONTEXT !== 'production' ? process.env.DEPLOY_PRIME_URL : process.env.URL) || 'https://visilogo.com';

const sha256 = (text) => createHash('sha256').update(text, 'utf8').digest('hex');
const warsawIso = (date) => {
  // ISO 8601 with the Polish offset, as the contract asks for zoned dates.
  const offsetMin = -new Date(date.toLocaleString('en-US', { timeZone: 'UTC' })).getTime() / 60000 +
    new Date(date.toLocaleString('en-US', { timeZone: 'Europe/Warsaw' })).getTime() / 60000;
  const local = new Date(date.getTime() + offsetMin * 60000);
  const sign = offsetMin >= 0 ? '+' : '-';
  const hh = String(Math.floor(Math.abs(offsetMin) / 60)).padStart(2, '0');
  const mm = String(Math.abs(offsetMin) % 60).padStart(2, '0');
  return `${local.toISOString().slice(0, 19)}${sign}${hh}:${mm}`;
};

export const reportUrl = (id) => `${SITE_URL}/raport-audytu?id=${id}`;

const envelope = ({ isTest = false, type, lead, leadId = null, consent = null, attribution = {}, data = {}, now = new Date() }) => ({
  contract_version: CONTRACT_VERSION,
  event_type: type,
  event_id: randomUUID(),
  occurred_at: warsawIso(now),
  producer: 'W2',
  source: isTest ? 'test' : 'site_audit',
  lead_id: leadId,
  lead,
  consent,
  attribution,
  data,
});

/* lead.created: the visitor's own data, both consents and where they came from. */
export const leadCreated = (record, { now = new Date() } = {}) => {
  const marketing = record.consent_marketing === true;
  const shownText = marketing ? MARKETING_TEXT : INFO_TEXT;
  return envelope({
    isTest: record.test === true,
    type: 'lead.created',
    now,
    lead: {
      company: record.company || '',
      name: record.name || '',
      email: record.email,
      phone: record.phone || '',
      website: record.url,
      industry: record.industry || '',
      city: record.city || '',
      need: 'audyt strony',
      message: record.competitor_url ? `Konkurent do porównania: ${record.competitor_url}` : '',
      form_type: 'Audyt strony w 60 sekund',
    },
    consent: {
      service: 'tak',
      marketing: marketing ? 'tak' : 'nie',
      text_version: marketing ? MARKETING_VERSION : INFO_VERSION,
      text_snapshot: shownText,
      text_hash: sha256(shownText),
      info_version: INFO_VERSION,
      info_hash: sha256(INFO_TEXT),
      consent_url: record.page_url || `${SITE_URL}/audyt-strony`,
      privacy_version: PRIVACY_VERSION,
      given_at: warsawIso(new Date(record.created_at)),
      ip: record.ip || '',
      user_agent: record.user_agent || '',
    },
    attribution: record.attribution || {},
    data: { audit_id: record.id, audit_url: reportUrl(record.id), event_id_pixel: record.event_id || '' },
  });
};

const ALL_IDS = (report) => new Set([...(report.top || []), ...(report.other || [])].map((i) => i.id));

/* Yes/no flags W4 scores leads on. A check we could not run is false, never a guess. */
export const issueFlags = (report) => {
  const ids = ALL_IDS(report);
  return {
    brak_telefonu_na_1_ekranie: report.firstScreen ? !report.firstScreen.phone_visible && report.firstScreen.confidence === 'wysoka' : false,
    brak_przycisku_kontaktu: ids.has('no_cta_first_screen'),
    zle_na_telefonie: ids.has('no_viewport') || ids.has('small_fonts') || ids.has('small_tap_targets'),
    brak_https: ids.has('no_https'),
    bledy_strony: ids.has('console_errors'),
    strona_nie_dziala: ids.has('site_down'),
    wolna_strona: ids.has('slow'),
    niejasny_pierwszy_ekran: ids.has('business_unclear'),
  };
};

/* audit.ready: what W4 needs to write the report e-mail and the sequence. */
export const auditReady = (record, report, { leadId = null, now = new Date() } = {}) =>
  envelope({
    isTest: record.test === true,
    type: 'audit.ready',
    now,
    leadId,
    lead: { email: record.email, website: record.url },
    data: {
      audit_id: record.id,
      audit_url: reportUrl(record.id),
      pdf_url: `${reportUrl(record.id)}&pdf=1`,
      status: report.status,
      score: report.score,
      pain_points: report.top.map((issue) => issue.title),
      // Requested by W4: short title, what it means for the company's customers, how to fix it.
      pain_details: report.top.map((issue) => ({ id: issue.id, tytul: issue.title, skutek: issue.detail, wskazowka: issue.fix, godziny: issue.hours })),
      technologia: report.checks?.technology || '',
      checks: issueFlags(report),
      hours_estimate: report.hours,
      recommended_package: report.plan?.name || '',
      recommended_package_id: report.plan?.id || '',
      recommended_package_price: report.plan?.price || '',
      segment: report.segment || '',
      pagespeed_mobile: report.pagespeed?.scores?.performance ?? null,
      competitor: report.competitor ? { url: report.competitor.url, pagespeed_mobile: report.competitor.performance } : null,
      first_impression: report.firstScreen?.first_impression || '',
    },
  });

/* Posts one event. Returns { ok, leadId } and never throws: a failed send is retried by the caller. */
export const sendEvent = async (event, { url = WEBHOOK_URL, fetchImpl = fetch, log = console } = {}) => {
  if (!url) return { ok: false, leadId: null };
  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(10000),
    });
    let leadId = null;
    try {
      leadId = (await response.json())?.lead_id || null;
    } catch (error) {
      // Make answers "Accepted" as text until W1's scenario returns JSON.
    }
    if (!response.ok) log.error?.('lead webhook refused', event.event_type, response.status);
    return { ok: response.ok, leadId };
  } catch (error) {
    log.error?.('lead webhook failed', event.event_type, error.message);
    return { ok: false, leadId: null };
  }
};
