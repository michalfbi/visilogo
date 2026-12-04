import { createHash } from 'node:crypto';

/*
 * Abuse and cost limits. Counters are per UTC day.
 *   AUDIT_PER_IP_DAILY   audits one visitor may order a day (default 3, as in the W5 terms)
 *   AUDIT_DAILY_LIMIT    audits the whole site runs a day (default 60)
 *   AI_DAILY_LIMIT       AI reviews a day (default 50, about 0,03 USD each); past it reports run without the AI part
 * A counter that is read and written separately can overshoot by a request or two under load. That is fine for a cap.
 */
const num = (value, fallback) => (Number.isFinite(Number(value)) && Number(value) > 0 ? Number(value) : fallback);
export const LIMITS = {
  perIp: num(process.env.AUDIT_PER_IP_DAILY, 3),
  daily: num(process.env.AUDIT_DAILY_LIMIT, 60),
  ai: num(process.env.AI_DAILY_LIMIT, 50),
};

export const today = (now = new Date()) => now.toISOString().slice(0, 10);

// IPs are only kept as a salted hash here; the raw IP goes once into the consent record (W5 section 1).
export const hashIp = (ip, salt = process.env.AUDIT_IP_SALT || 'visilogo-audyt') =>
  createHash('sha256').update(`${salt}:${ip || 'unknown'}`).digest('hex').slice(0, 32);

const bump = async (store, key, max) => {
  const current = (await store.get(key, { type: 'json' })) || 0;
  if (current >= max) return false;
  await store.setJSON(key, current + 1, { metadata: { day: key.split('/')[1] } });
  return true;
};

/* Returns null when the audit may run, or a reason code. */
export const takeAuditSlot = async (store, ip, { now = new Date(), limits = LIMITS } = {}) => {
  const day = today(now);
  const ipKey = `ip/${day}/${hashIp(ip)}`;
  const ipCount = (await store.get(ipKey, { type: 'json' })) || 0;
  if (ipCount >= limits.perIp) return 'per_ip';
  if (!(await bump(store, `day/${day}`, limits.daily))) return 'daily';
  await store.setJSON(ipKey, ipCount + 1, { metadata: { day } });
  return null;
};

export const takeAiSlot = async (store, { now = new Date(), limits = LIMITS } = {}) => bump(store, `ai/${today(now)}`, limits.ai);
