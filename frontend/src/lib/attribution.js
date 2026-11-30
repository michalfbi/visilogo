import { getConsent, isPrerender, onConsentChange } from './consent';

/*
 * Where the visit came from, so every inquiry says which ad or post brought it.
 * Read once from the landing address (UTM labels, ad-click markers) and the referrer.
 * Kept in memory for the visit; written to sessionStorage only after the visitor agrees to measurement,
 * so it then also survives a full page reload. The click identifiers themselves
 * (fbclid, gclid) are never stored or sent: only the fact that one was present.
 */
const STORAGE_KEY = 'visilogo:source';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const clean = (value) => String(value || '').trim().slice(0, 120);

const KNOWN_REFERRERS = [
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/, 'Facebook'],
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)google\.[a-z.]+$/, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, 'LinkedIn'],
  [/(^|\.)tiktok\.com$/, 'TikTok'],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/, 'YouTube'],
];

const referrerHost = () => {
  try {
    if (!document.referrer) return '';
    const host = new URL(document.referrer).hostname.replace(/^www\./, '');
    return host === window.location.hostname.replace(/^www\./, '') ? '' : host;
  } catch (error) {
    return '';
  }
};

const readLanding = () => {
  const params = new URLSearchParams(window.location.search);
  const source = { landing_page: window.location.pathname, referrer: referrerHost(), click: '' };
  UTM_KEYS.forEach((key) => {
    source[key] = clean(params.get(key));
  });
  if (params.has('fbclid')) source.click = 'Facebook/Instagram';
  else if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) source.click = 'Google Ads';
  return source;
};

const hasSignal = (source) => Boolean(source && (source.utm_source || source.utm_campaign || source.click || source.referrer));

const readStored = () => {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY));
  } catch (error) {
    return null;
  }
};

const persist = () => {
  try {
    const consent = getConsent();
    if (consent.analytics || consent.ads) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(visit));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // No storage: the source still holds for as long as the page is not reloaded.
  }
};

let visit = null;

export const initAttribution = () => {
  if (visit || isPrerender()) return;
  const landing = readLanding();
  const stored = readStored();
  // A reload inside the same visit must not replace "Facebook ad" with "direct".
  visit = hasSignal(landing) || !stored ? landing : stored;
  persist();
  onConsentChange(persist);
};

/* One readable line, e.g. "facebook / paid / pakiet-5h / wideo-1" or "Facebook (bez oznaczenia reklamy)". */
export const sourceLabel = () => {
  if (!visit) return '';
  if (visit.utm_source || visit.utm_campaign) {
    return [visit.utm_source, visit.utm_medium, visit.utm_campaign, visit.utm_content].filter(Boolean).join(' / ');
  }
  if (visit.click) return `${visit.click} (kliknięcie bez oznaczenia reklamy)`;
  if (visit.referrer) {
    const known = KNOWN_REFERRERS.find(([rule]) => rule.test(visit.referrer));
    return known ? `${known[0]} (bez oznaczenia)` : visit.referrer;
  }
  return 'wejście bezpośrednie';
};

/* Fields added to every form sent to the webhook. */
export const attributionFields = () => {
  if (!visit) return {};
  const fields = { lead_source: sourceLabel(), landing_page: visit.landing_page, referrer: visit.referrer };
  UTM_KEYS.forEach((key) => {
    fields[key] = visit[key];
  });
  return fields;
};
