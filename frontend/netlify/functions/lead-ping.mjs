import { createHash } from 'node:crypto';
import { openStores } from '../audit/store.mjs';

/*
 * POST /api/zgloszenie-ping: a Telegram message to Michał about every "Pogotowie stron" inquiry,
 * so the page's promise (an answer within 2 business hours) can be kept. The inquiry itself still
 * goes to the lead webhook from the browser; this is only the alarm bell, and the form works
 * whether or not it rings.
 *
 * Netlify environment variables (never in the repo): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
 * Without them the function answers 204 and sends nothing.
 *
 * Abuse guard: at most 5 pings per IP and 60 per day (counters in audit-limits, ping/<day>/…,
 * removed after 3 days by audit-cleanup). The IP is kept only as a salted hash.
 */
const PER_IP = 5;
const PER_DAY = 60;

const clip = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const empty = (status) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

const bump = async (store, key) => {
  const count = ((await store.get(key, { type: 'json' })) || 0) + 1;
  await store.setJSON(key, count, { metadata: { createdAt: new Date().toISOString() } });
  return count;
};

export default async (req, context) => {
  if (req.method !== 'POST') return empty(405);
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return empty(204);

  let body;
  try {
    body = await req.json();
  } catch (error) {
    return empty(400);
  }
  const website = clip(body.website, 120);
  const name = clip(body.name, 60);
  if (!website || !name) return empty(400);

  const day = new Date().toISOString().slice(0, 10);
  const ipHash = createHash('sha256')
    .update(`${process.env.AUDIT_IP_SALT || ''}:${context.ip || ''}`)
    .digest('hex')
    .slice(0, 16);
  const { limits } = openStores();
  if ((await bump(limits, `ping/${day}/${ipHash}`)) > PER_IP || (await bump(limits, `ping/${day}/all`)) > PER_DAY) return empty(429);

  const text = [
    '🚨 Pogotowie stron: nowe zgłoszenie',
    `Strona: ${website}`,
    `Problem: ${clip(body.symptom, 80)}`,
    `Pakiet: ${clip(body.tier, 40)}`,
    `Imię: ${name}`,
    body.phone ? `Telefon: ${clip(body.phone, 30)}` : 'Telefonu brak, odpowiedź e-mailem',
    body.source ? `Źródło: ${clip(body.source, 60)}` : '',
    'Obiecaliśmy odpowiedź w 2 h robocze.',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    if (!res.ok) console.error('lead-ping: Telegram answered', res.status);
  } catch (error) {
    console.error('lead-ping: Telegram unreachable', error.message);
  }
  return empty(204);
};

export const config = { path: '/api/zgloszenie-ping', method: 'POST' };
