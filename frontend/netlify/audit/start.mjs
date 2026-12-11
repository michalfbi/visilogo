import { randomBytes } from 'node:crypto';
import { normalizeUrl, UnsafeUrlError } from './safe-fetch.mjs';
import { takeAuditSlot } from './limits.mjs';

/*
 * Checks a form submission and turns it into a pending audit record.
 * Pure apart from the limits store, so tests can call it directly.
 */
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;
const MIN_FILL_MS = 2500;
const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_page', 'referrer', 'lead_source'];
const clip = (v, n = 200) => String(v ?? '').trim().slice(0, n);

export const newAuditId = () => randomBytes(12).toString('base64url');

export class FormError extends Error {
  constructor(message, status = 400, code = 'invalid') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const prepareAudit = async (body, { ip = '', userAgent = '', limits, now = new Date(), test = false } = {}) => {
  // Bots: the hidden field is filled, or the form went out faster than a person can type.
  if (!test && (clip(body.company_site) || (Number(body.elapsed_ms) && Number(body.elapsed_ms) < MIN_FILL_MS))) {
    throw new FormError('Nie udało się wysłać formularza. Spróbuj jeszcze raz za chwilę.', 400, 'bot');
  }
  let url;
  try {
    url = normalizeUrl(body.url).href;
  } catch (error) {
    if (error instanceof UnsafeUrlError) throw new FormError(error.message, 400, 'url');
    throw error;
  }
  const email = clip(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) throw new FormError('Wpisz poprawny adres e-mail, na który wyślemy raport.', 400, 'email');
  let competitor = clip(body.competitor_url, 300);
  if (competitor) {
    try {
      competitor = normalizeUrl(competitor).href;
    } catch (error) {
      throw new FormError(`Adres konkurenta: ${error.message}`, 400, 'competitor');
    }
  }

  // Test runs (batch checks before launch) skip the per-visitor limit but still count toward the daily cap.
  const blocked = limits ? await takeAuditSlot(limits, test ? `test-${newAuditId()}` : ip, { now }) : null;
  if (blocked === 'per_ip') throw new FormError('Z tego połączenia zamówiono dziś już 3 audyty. Kolejny możesz zamówić jutro albo napisać do nas przez formularz kontaktowy.', 429, 'per_ip');
  if (blocked === 'daily') throw new FormError('Dzisiejsza pula darmowych audytów się wyczerpała. Zostaw kontakt w formularzu na stronie głównej, a zrobimy audyt ręcznie.', 429, 'daily');

  const attribution = Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, clip(body[key], 200)]));
  return {
    id: newAuditId(),
    status: 'pending',
    created_at: now.toISOString(),
    url,
    competitor_url: competitor || '',
    email,
    name: clip(body.name, 80),
    company: clip(body.company, 120),
    phone: clip(body.phone, 30),
    industry: clip(body.industry, 60),
    city: clip(body.city, 60),
    consent_marketing: body.consent_marketing === true,
    page_url: clip(body.page_url, 300),
    event_id: clip(body.event_id, 80),
    ip,
    user_agent: clip(userAgent, 300),
    attribution,
    test,
    lead_id: null,
    delivered: { lead_created: false, audit_ready: false },
  };
};
