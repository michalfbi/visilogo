import { GA_MEASUREMENT_ID, META_PIXEL_ID } from './site';
import { getConsent, isPrerender, onConsentChange } from './consent';

/*
 * Google Analytics 4 and the Meta Pixel.
 * Nothing is requested from Google or Meta until the visitor agrees in the cookie banner
 * (analytics and ads are separate choices). After a refusal the scripts never load.
 * No form values (name, phone, e-mail) are passed to either tool.
 *
 * Events:            Meta                     GA4
 *   page view        PageView                 page_view
 *   plan page        ViewContent              view_plan
 *   contact / plan   Lead                     generate_lead
 *   free tool        ToolLead / ToolUse       tool_lead / tool_use
 *   phone link       Contact                  phone_click (content_name / form_type "filmy" on the video page)
 *   video page       ViewContent (filmy)      view_item
 *   video plan click PakietKlik (custom)      select_item
 *   video sound on   FilmPlay (custom)        video_start
 *   video form       Lead (form_type filmy)   generate_lead
 */
let gaLoaded = false;
let pixelLoaded = false;
let lastPixelPage = null;

const inject = (src) => {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

const googleConsent = ({ analytics, ads }) => ({
  analytics_storage: analytics ? 'granted' : 'denied',
  ad_storage: ads ? 'granted' : 'denied',
  ad_user_data: ads ? 'granted' : 'denied',
  ad_personalization: ads ? 'granted' : 'denied',
});

function gtag() {
  // gtag.js reads the arguments object itself, so this must stay a plain function.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

const loadGa = (consent) => {
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  gtag('consent', 'default', googleConsent(consent));
  gtag('js', new Date());
  // The first page view is sent here; later ones come from GA's "page changes based on
  // browser history events" (enhanced measurement, on by default), so none are sent by hand.
  gtag('config', GA_MEASUREMENT_ID);
  inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`);
};

const pageKey = () => `${window.location.pathname}${window.location.search}`;

const loadPixel = () => {
  pixelLoaded = true;
  if (!window.fbq) {
    const fbq = function fbq() {
      // eslint-disable-next-line prefer-rest-params, prefer-spread
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      // eslint-disable-next-line prefer-rest-params
      else fbq.queue.push(arguments);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
  }
  // Page views are sent by hand on every route change, so the pixel's own history listener is off.
  // Without allowDuplicatePageViews the library drops every PageView after the first one.
  window.fbq.disablePushState = true;
  window.fbq.allowDuplicatePageViews = true;
  // Only the events listed above are sent. With automatic setup left on, the pixel also reports
  // button clicks and page metadata on its own and, on a form submit, sends hashed name, e-mail and
  // phone taken from the form fields (checked on the live site, 30 Nov 2026). The privacy policy
  // promises that form values never reach Meta, so this line must stay.
  window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
  window.fbq('consent', 'grant');
  window.fbq('init', META_PIXEL_ID);
  window.fbq('track', 'PageView');
  lastPixelPage = pageKey();
  inject('https://connect.facebook.net/en_US/fbevents.js');
};

const apply = (consent) => {
  if (GA_MEASUREMENT_ID) {
    if (consent.analytics && !gaLoaded) loadGa(consent);
    else if (gaLoaded) {
      window[`ga-disable-${GA_MEASUREMENT_ID}`] = !consent.analytics;
      gtag('consent', 'update', googleConsent(consent));
    }
  }
  if (META_PIXEL_ID) {
    if (consent.ads && !pixelLoaded) loadPixel();
    else if (pixelLoaded) window.fbq('consent', consent.ads ? 'grant' : 'revoke');
  }
};

const gaOn = () => gaLoaded && getConsent().analytics;
const pixelOn = () => pixelLoaded && getConsent().ads;

export const initTracking = () => {
  if (isPrerender() || (!GA_MEASUREMENT_ID && !META_PIXEL_ID)) return;
  apply(getConsent());
  onConsentChange(apply);

  // Every phone link on the site, wherever it sits.
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest?.('a[href^="tel:"]');
      if (!link) return;
      const onVideoPage = window.location.pathname.replace(/\/$/, '') === '/filmy-na-social-media';
      if (pixelOn()) window.fbq('track', 'Contact', { content_name: onVideoPage ? 'filmy' : 'Telefon', ...(onVideoPage && { form_type: 'filmy' }) });
      if (gaOn()) gtag('event', 'phone_click', { page_path: window.location.pathname, ...(onVideoPage && { form_type: 'filmy' }) });
    },
    { capture: true },
  );
};

/* Called on every route change. GA counts these itself (see loadGa). */
export const trackPageView = () => {
  if (!pixelOn() || lastPixelPage === pageKey()) return;
  lastPixelPage = pageKey();
  window.fbq('track', 'PageView');
};

export const trackViewPlan = (planName) => {
  if (pixelOn()) window.fbq('track', 'ViewContent', { content_name: planName, content_category: 'Pakiet' });
  if (gaOn()) gtag('event', 'view_plan', { plan: planName });
};

/* A real inquiry: the contact form or a question about a plan. This is the event ads should optimise for. */
export const trackLead = (formType, eventId, extra = {}) => {
  if (pixelOn()) window.fbq('track', 'Lead', { content_name: formType, form_type: formType, ...extra }, { eventID: eventId });
  if (gaOn()) gtag('event', 'generate_lead', { form_type: formType, ...extra });
};

/* /filmy-na-social-media: the visit, a click on a plan, and sound switched on in an example. */
export const trackVideoPage = () => {
  if (pixelOn()) window.fbq('track', 'ViewContent', { content_name: 'filmy', content_category: 'Filmy na social media' });
  if (gaOn()) gtag('event', 'view_item', { item_list_name: 'filmy', items: [{ item_name: 'Filmy na social media' }] });
};

export const trackPlanClick = (plan, value) => {
  if (pixelOn()) window.fbq('trackCustom', 'PakietKlik', { pakiet: plan, value, currency: 'PLN' });
  if (gaOn()) gtag('event', 'select_item', { item_list_name: 'filmy', pakiet: plan, value, currency: 'PLN', items: [{ item_name: plan, price: value }] });
};

export const trackFilmPlay = (title) => {
  if (pixelOn()) window.fbq('trackCustom', 'FilmPlay', { content_name: title });
  if (gaOn()) gtag('event', 'video_start', { video_title: title });
};

/* A free tool: a softer signal, kept apart from Lead so ads are not tuned to tool users. */
export const trackTool = (toolName, leftContact) => {
  if (pixelOn()) window.fbq('trackCustom', leftContact ? 'ToolLead' : 'ToolUse', { content_name: toolName });
  if (gaOn()) gtag('event', leftContact ? 'tool_lead' : 'tool_use', { tool: toolName });
};
