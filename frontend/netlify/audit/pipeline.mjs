import { fetchPage, normalizeUrl } from './safe-fetch.mjs';
import { checkHtml } from './html-checks.mjs';
import { runPageSpeed, summarizeLighthouse } from './pagespeed.mjs';
import { reviewFirstScreen } from './first-screen-ai.mjs';
import { buildFindings } from './findings.mjs';

/*
 * One audit, start to finish. Steps run in parallel where they can:
 *   page HTML (our own fetch)  ┐
 *   PageSpeed for the site     ├─> AI look at the phone screenshot ─> findings
 *   PageSpeed for a competitor ┘
 * Any step may fail; the report then says what it could not check instead of guessing.
 * Returns { report, screenshot }: the screenshot is stored apart from the report.
 */
export const runAudit = async (record, deps = {}) => {
  const {
    pageSpeed = async (url) => summarizeLighthouse(await runPageSpeed(url)),
    competitorSpeed = async (url) => summarizeLighthouse(await runPageSpeed(url, { categories: ['performance'] })),
    getPage = fetchPage,
    reviewScreen = reviewFirstScreen,
    allowAi = async () => true,
    log = console,
    now = () => new Date(),
  } = deps;
  const started = Date.now();
  const url = normalizeUrl(record.url).href;
  const notes = [];

  const competitorUrl = (() => {
    try {
      return record.competitor_url ? normalizeUrl(record.competitor_url).href : null;
    } catch (error) {
      notes.push('Adres konkurenta był niepoprawny, więc porównanie pominęliśmy.');
      return null;
    }
  })();

  const [pageResult, psiResult, rivalResult] = await Promise.allSettled([
    getPage(url),
    pageSpeed(url),
    competitorUrl ? competitorSpeed(competitorUrl) : Promise.resolve(null),
  ]);

  const psi = psiResult.status === 'fulfilled' ? psiResult.value : null;
  if (!psi) {
    log.warn?.('pagespeed failed', psiResult.reason?.message);
    notes.push('Google PageSpeed nie odpowiedział, więc w raporcie nie ma pomiaru szybkości.');
  }
  let page = pageResult.status === 'fulfilled' ? pageResult.value : { ok: false, status: 0, error: 'network', html: '' };
  // Some servers turn away our fetch but serve Google: if PageSpeed loaded the page, it works.
  if (!page.ok && psi?.scores.performance !== null && psi?.finalUrl) {
    page = { ok: true, status: 200, finalUrl: psi.finalUrl, html: '', htmlBlocked: true };
    notes.push('Serwer strony nie wpuścił naszego sprawdzenia kodu, więc część punktów (telefon, formularz, opis dla Google) pominęliśmy.');
  }
  const html = page.ok && page.html ? checkHtml(page.html, { now: now() }) : null;

  let firstScreen = null;
  if (psi?.screenshot && page.ok) {
    if (await allowAi()) {
      firstScreen = await reviewScreen({ screenshot: psi.screenshot, url, title: html?.title, textSample: html?.textSample });
      if (!firstScreen) notes.push('Ocena pierwszego ekranu była chwilowo niedostępna.');
    } else {
      notes.push('Ocena pierwszego ekranu była dziś niedostępna (dzienny limit).');
    }
  }

  const rival = rivalResult.status === 'fulfilled' ? rivalResult.value : null;
  if (competitorUrl && !rival) notes.push('Nie udało się zmierzyć strony konkurenta.');

  const findings = buildFindings({ page, html, psi, ai: firstScreen });
  const report = {
    id: record.id,
    status: 'ready',
    url,
    finalUrl: page.finalUrl || url,
    industry: record.industry || '',
    createdAt: record.created_at,
    finishedAt: now().toISOString(),
    durationMs: Date.now() - started,
    ...findings,
    pagespeed: psi ? { scores: psi.scores, metrics: psi.metrics, fetchedAt: psi.fetchedAt } : null,
    firstScreen: firstScreen && {
      business_clear: firstScreen.business_clear,
      business_description: firstScreen.business_description,
      phone_visible: firstScreen.phone_visible,
      contact_button_visible: firstScreen.contact_button_visible,
      obstruction: firstScreen.obstruction,
      first_impression: firstScreen.first_impression,
      confidence: firstScreen.confidence,
    },
    competitor:
      competitorUrl && rival
        ? { url: competitorUrl, performance: rival.scores.performance, lcpS: rival.metrics.lcpS }
        : null,
    checks: html && {
      title: html.title,
      hasDescription: Boolean(html.description),
      telLinks: html.telLinks,
      contactForms: html.contactForms,
      hasLocalSchema: html.hasLocalSchema,
      copyrightYear: html.copyrightYear,
      generator: html.generator,
      technology: html.technology,
    },
    hasScreenshot: Boolean(psi?.screenshot),
    notes,
  };
  return { report, screenshot: psi?.screenshot || null, aiUsage: firstScreen?.usage || null };
};
