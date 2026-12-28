// One place for the facts every page repeats: contact, profiles, the lead webhook.
export const SITE_URL = 'https://visilogo.com';
export const SITE_NAME = 'VisiLogo';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const PHONE_DISPLAY = '727 705 664';
export const PHONE_E164 = '+48727705664';
export const PHONE_HREF = `tel:${PHONE_E164}`;

// Legal identity: who runs VisiLogo. Shown in the privacy policy, the terms and the e-mail footer.
export const OWNER_NAME = 'Michał Pakuła';
export const POSTAL_ADDRESS = 'Kozów 33, 26-212 Smyków';
export const CONTACT_EMAIL = 'kontakt@visilogo.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

export const GOOGLE_PROFILE_URL =
  'https://www.google.com/maps/place/Visilogo/@51.953761,19.1343692,6z/data=!4m6!3m5!1s0x4719d3297fbdd97d:0xac90ba0d53d04fed!8m2!3d51.953761!4d19.1343692!16s%2Fg%2F11xv_g46sn';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597058670627';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/micha%C5%82-paku%C5%82a-0b5b382b7';
export const INSTAGRAM_URL = 'https://www.instagram.com/visilogo_pl/';
export const YOUTUBE_URL = 'https://www.youtube.com/channel/UC4sTo874coDXv_MDTV-aohw';

// Booking page for the free video consultation (Calendly, set up by the lead pipeline). Empty = the report links to the contact form.
export const BOOKING_URL = '';

export const WEBHOOK_URL = 'https://hook.eu1.make.com/we5gnbk29ew8kcg4s64vi1xon7ig4pjs';

// Measurement. A tool stays off, and the cookie banner stays hidden, until its ID is filled in.
// Meta Pixel: the 15-16 digit "ID zbioru danych" from Events Manager. GA4: the "G-…" measurement ID.
// Both IDs are public (they are visible in the page source), so they can live here.
export const META_PIXEL_ID = process.env.REACT_APP_META_PIXEL_ID || '4723421017942536';
export const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID || 'G-XWEVS281QG';
// Google Ads: the "AW-…" conversion ID and the labels of two conversion actions (Ads > Goals > Conversions,
// "Use Google tag" > the part after the slash in send_to). Empty = Google Ads stays off and is not mentioned
// in the cookie banner or the privacy policy. Loaded only with the "Skuteczność reklam" consent.
// Google Ads account 977-881-2152 (28.12.2026): conversions „Zgłoszenie – formularz” (150 zł) and „Kliknięcie numeru telefonu” (50 zł).
export const GOOGLE_ADS_ID = process.env.REACT_APP_GOOGLE_ADS_ID || 'AW-18645944235';
export const GOOGLE_ADS_LEAD_LABEL = process.env.REACT_APP_GOOGLE_ADS_LEAD_LABEL || '9zK5CLqe4dYdEKuPirtF';
export const GOOGLE_ADS_CALL_LABEL = process.env.REACT_APP_GOOGLE_ADS_CALL_LABEL || 'A0c_CL2e4dYdEKuPirtF';

// Google rating as read from the public profile. Update both values together.
export const GOOGLE_RATING = { value: '5,0', count: 16, asOf: '27.11.2026' };

// Lighthouse scores for visilogo.com (PageSpeed Insights, mobile). Re-measure after bigger changes.
export const PAGESPEED = {
  asOf: '28.11.2026',
  url: 'https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fvisilogo.com%2F&form_factor=mobile',
  scores: [
    ['Wydajność', 96],
    ['Dostępność', 100],
    ['Dobre praktyki', 100],
    ['SEO', 100],
  ],
};
