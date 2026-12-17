import { GA_MEASUREMENT_ID, GOOGLE_ADS_ID, META_PIXEL_ID } from './site';

/*
 * The visitor's cookie choice: one record in localStorage, read by the banner and by tracking.js.
 * Remembering the choice itself needs no consent; everything it switches on does.
 */
const STORAGE_KEY = 'visilogo:consent';
const OPEN_EVENT = 'visilogo:consent-open';
const VERSION = 1;

export const HAS_ANALYTICS = Boolean(GA_MEASUREMENT_ID);
export const HAS_META_PIXEL = Boolean(META_PIXEL_ID);
export const HAS_GOOGLE_ADS = Boolean(GOOGLE_ADS_ID);
// One "Skuteczność reklam" choice covers both ad tools.
export const HAS_ADS = HAS_META_PIXEL || HAS_GOOGLE_ADS;
export const HAS_TRACKING = HAS_ANALYTICS || HAS_ADS;

export const isPrerender = () => typeof window === 'undefined' || /ReactSnap/i.test(window.navigator.userAgent);

const NONE = Object.freeze({ decided: false, analytics: false, ads: false });
const listeners = new Set();
let current = null;

const load = () => {
  if (!HAS_TRACKING || isPrerender()) return NONE;
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!saved || saved.v !== VERSION) return NONE;
    return { decided: true, analytics: HAS_ANALYTICS && saved.analytics === true, ads: HAS_ADS && saved.ads === true };
  } catch (error) {
    return NONE;
  }
};

export const getConsent = () => {
  if (!current) current = load();
  return current;
};

export const setConsent = ({ analytics, ads }) => {
  current = { decided: true, analytics: HAS_ANALYTICS && Boolean(analytics), ads: HAS_ADS && Boolean(ads) };
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: VERSION, analytics: current.analytics, ads: current.ads, at: new Date().toISOString() }),
    );
  } catch (error) {
    // Private mode or blocked storage: the choice holds until the tab is closed.
  }
  listeners.forEach((listener) => listener(current));
};

export const onConsentChange = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/* The footer link "Ustawienia cookies" reopens the banner through these two. */
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const onOpenConsentSettings = (handler) => {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
};
