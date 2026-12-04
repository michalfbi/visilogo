/*
 * Google PageSpeed Insights (Lighthouse on a simulated phone).
 * runPageSpeed() calls the public API; summarizeLighthouse() reads any Lighthouse result,
 * so a local `lighthouse` run gives the same summary in tests.
 */
const ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

export class PageSpeedError extends Error {}

export const runPageSpeed = async (url, { apiKey = process.env.PAGESPEED_API_KEY, categories = CATEGORIES, timeoutMs = 70000, fetchImpl = fetch } = {}) => {
  const params = new URLSearchParams({ url, strategy: 'mobile', locale: 'pl' });
  categories.forEach((c) => params.append('category', c));
  if (apiKey) params.set('key', apiKey);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(`${ENDPOINT}?${params}`, { signal: controller.signal });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.lighthouseResult) {
      throw new PageSpeedError(data?.error?.message || `PageSpeed ${response.status}`);
    }
    return data.lighthouseResult;
  } catch (error) {
    if (error.name === 'AbortError') throw new PageSpeedError('PageSpeed timeout');
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

const score = (lhr, id) => {
  const value = lhr.categories?.[id]?.score;
  return typeof value === 'number' ? Math.round(value * 100) : null;
};
const audit = (lhr, id) => lhr.audits?.[id] || null;
const seconds = (ms) => (typeof ms === 'number' ? Math.round(ms / 100) / 10 : null);
const failed = (lhr, id) => {
  const a = audit(lhr, id);
  return Boolean(a && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'informative' && a.score === 0);
};

/* Bytes Lighthouse says could be saved on images, summed over its image audits. */
const imageSavingsKb = (lhr) => {
  const ids = ['uses-optimized-images', 'modern-image-formats', 'uses-responsive-images', 'offscreen-images', 'image-delivery-insight'];
  const bytes = ids.reduce((sum, id) => sum + (audit(lhr, id)?.details?.overallSavingsBytes || 0), 0);
  return Math.round(bytes / 1024);
};

export const summarizeLighthouse = (lhr) => {
  const shot = audit(lhr, 'final-screenshot')?.details?.data || null;
  return {
    finalUrl: lhr.finalDisplayedUrl || lhr.finalUrl || null,
    fetchedAt: lhr.fetchTime || null,
    lighthouseVersion: lhr.lighthouseVersion || null,
    scores: {
      performance: score(lhr, 'performance'),
      accessibility: score(lhr, 'accessibility'),
      bestPractices: score(lhr, 'best-practices'),
      seo: score(lhr, 'seo'),
    },
    metrics: {
      lcpS: seconds(audit(lhr, 'largest-contentful-paint')?.numericValue),
      fcpS: seconds(audit(lhr, 'first-contentful-paint')?.numericValue),
      tbtMs: Math.round(audit(lhr, 'total-blocking-time')?.numericValue ?? NaN) || 0,
      cls: Math.round((audit(lhr, 'cumulative-layout-shift')?.numericValue ?? 0) * 100) / 100,
      pageKb: Math.round((audit(lhr, 'total-byte-weight')?.numericValue || 0) / 1024),
    },
    flags: {
      noViewport: failed(lhr, 'viewport'),
      smallFonts: failed(lhr, 'font-size'),
      smallTapTargets: failed(lhr, 'target-size') || failed(lhr, 'tap-targets'),
      consoleErrors: failed(lhr, 'errors-in-console'),
      notHttps: failed(lhr, 'is-on-https'),
    },
    imageSavingsKb: imageSavingsKb(lhr),
    // Phone screenshot of the first screen as a data: URL (JPEG), as Lighthouse took it.
    screenshot: typeof shot === 'string' && shot.startsWith('data:image/') ? shot : null,
  };
};
