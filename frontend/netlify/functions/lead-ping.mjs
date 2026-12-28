import { createHash } from 'node:crypto';
import { openStores } from '../audit/store.mjs';

/*
 * POST /api/zgloszenie-ping: a Telegram message to Michał about every "Pogotowie stron" inquiry
 * and every "Strona za 999 zł" inquiry (kind: 'strona-999', which sends `about` instead of a website),
 * and every agency asking for rates on /dla-agencji (kind: 'agencja', also with `about`),
 * and every inquiry from the form under a guide or on /en (kind: 'poradnik', with `about`, `place` and `lang`),
 * so the page's promise (an answer within 2 business hours) can be kept. The inquiry itself still
 * goes to the lead webhook from the browser; this is only the alarm bell, and the form works
 * whether or not it rings.
 *
 * Netlify environment variables (never in the repo): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
 * Without them the function answers 204 and sends nothing.
 *
 * The message is meant to be answered from a phone between visits: the caller's number is written
 * as +48…, which Telegram turns into a tap-to-call link, the e-mail address becomes a tap-to-write
 * link, and a ready reply (subject and text) sits in code blocks, which Telegram copies on a tap.
 * Telegram allows no tel: or mailto: links in messages or buttons, hence this shape.
 *
 * Abuse guard: at most 5 pings per IP and 60 per day (counters in audit-limits, ping/<day>/…,
 * removed after 3 days by audit-cleanup). The IP is kept only as a salted hash.
 */
const PER_IP = 5;
const PER_DAY = 60;

const clip = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
// Telegram HTML mode: only these three characters need escaping.
const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Polish numbers written any way ("500 600 700", "0048…", "+48 …") become +48XXXXXXXXX; anything else stays as typed.
const dialable = (phone) => {
  const digits = phone.replace(/[^\d+]/g, '').replace(/^00/, '+');
  if (/^\d{9}$/.test(digits)) return `+48${digits}`;
  if (/^\+?48\d{9}$/.test(digits)) return `+${digits.replace(/^\+/, '')}`;
  return phone;
};

const looksLikeEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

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
  const agency = body.kind === 'agencja';
  const promo = body.kind === 'strona-999' || agency;
  const guide = body.kind === 'poradnik';
  const english = guide && body.lang === 'en';
  const about = clip(body.about, 300);
  if (!name || !(promo || guide ? about : website)) return empty(400);

  const day = new Date().toISOString().slice(0, 10);
  const ipHash = createHash('sha256')
    .update(`${process.env.AUDIT_IP_SALT || ''}:${context.ip || ''}`)
    .digest('hex')
    .slice(0, 16);
  const { limits } = openStores();
  if ((await bump(limits, `ping/${day}/${ipHash}`)) > PER_IP || (await bump(limits, `ping/${day}/all`)) > PER_DAY) return empty(429);

  const phone = clip(body.phone, 30);
  const email = clip(body.email, 120);
  const reply = english
    ? `Hello, this is Michał from VisiLogo. Thank you for your message${website ? ` about ${website}` : ''}. I am looking into it and will reply within one business day with the cause and a price. Please do not send any passwords yet.`
    : guide
    ? `Dzień dobry, tu Michał z VisiLogo. Dostałem wiadomość${website ? ` o stronie ${website}` : ''}. Sprawdzam sprawę i odezwę się w ciągu 1 dnia roboczego z przyczyną i ceną. Hasła do panelu na razie proszę nie wysyłać.`
    : agency
    ? 'Dzień dobry, tu Michał z VisiLogo. Dziękuję za wiadomość w sprawie współpracy. W ciągu 1 dnia roboczego odeślę stawki dla agencji i terminy. Jakich stron najczęściej Wam brakuje?'
    : promo
    ? 'Dzień dobry, tu Michał z VisiLogo. Dziękuję za zgłoszenie w sprawie strony za 999 zł netto. Odezwę się w ciągu 1 dnia roboczego, żeby ustalić zakres. Jeśli ma Pan/Pani logo i zdjęcia, można je już przygotować.'
    : `Dzień dobry, tu Michał z VisiLogo. Dostałem zgłoszenie o stronie ${website}. Już ją sprawdzam i odezwę się w ciągu 2 godzin roboczych z przyczyną i ceną naprawy. Hasła do panelu na razie proszę nie wysyłać.`;

  const text = [
    ...(guide
      ? [`🔎 <b>Zapytanie z poradnika${english ? ' (po angielsku)' : ''}</b>`, `Skąd: ${esc(clip(body.place, 100))}`, website ? `Strona: ${esc(website)}` : '', `Treść: ${esc(about)}`]
      : agency
      ? ['🤝 <b>Agencja: prośba o stawki</b>', `Agencja: ${esc(about)}`]
      : promo
      ? ['🟠 <b>Strona za 999 zł: nowe zgłoszenie</b>', `Firma: ${esc(about)}`]
      : [
          '🚨 <b>Pogotowie stron: nowe zgłoszenie</b>',
          `Strona: ${esc(website)}`,
          `Problem: ${esc(clip(body.symptom, 80))}`,
          `Pakiet: ${esc(clip(body.tier, 40))}`,
        ]),
    `Imię: ${esc(name)}`,
    phone ? `📞 Zadzwoń: ${esc(dialable(phone))}` : '',
    looksLikeEmail(email) ? `✉️ Napisz: ${esc(email)}` : '',
    !phone && !looksLikeEmail(email) ? 'Kontakt tylko w arkuszu leadów' : '',
    body.source ? `Źródło: ${esc(clip(body.source, 60))}` : '',
    promo || guide ? 'Obiecaliśmy odpowiedź w 1 dzień roboczy.' : 'Obiecaliśmy odpowiedź w 2 h robocze.',
    '\u00a0',
    'Gotowa odpowiedź (SMS lub mail, dotknij, by skopiować):',
    looksLikeEmail(email) ? `<code>${english ? 'Your website: VisiLogo' : guide ? 'Twoja strona: VisiLogo' : agency ? 'Współpraca z agencją: VisiLogo' : promo ? 'Strona za 999 zł: VisiLogo' : `Pogotowie stron VisiLogo: ${esc(website)}`}</code>` : '',
    `<code>${esc(reply)}</code>`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    if (!res.ok) console.error('lead-ping: Telegram answered', res.status);
  } catch (error) {
    console.error('lead-ping: Telegram unreachable', error.message);
  }
  return empty(204);
};

export const config = { path: '/api/zgloszenie-ping', method: 'POST' };
