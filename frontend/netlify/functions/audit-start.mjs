import { openStores } from '../audit/store.mjs';
import { FormError, prepareAudit } from '../audit/start.mjs';
import { leadCreated, sendEvent } from '../audit/events.mjs';

/* POST /api/audyt: the audit form. Answers with the report id at once; the audit runs in the background. */
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export default async (req, context) => {
  if (req.method !== 'POST') return json({ error: 'Metoda niedozwolona.' }, 405);
  let body;
  try {
    body = await req.json();
  } catch (error) {
    return json({ error: 'Nieprawidłowe dane formularza.' }, 400);
  }
  const stores = openStores();
  let record;
  try {
    // A batch test before launch sends the secret AUDIT_TEST_TOKEN; its leads are marked source "test".
    const token = process.env.AUDIT_TEST_TOKEN;
    const test = Boolean(token && req.headers.get('x-audit-test') === token);
    record = await prepareAudit(body, { ip: context.ip, userAgent: req.headers.get('user-agent') || '', limits: stores.limits, test });
  } catch (error) {
    if (error instanceof FormError) return json({ error: error.message, code: error.code }, error.status);
    console.error('audit-start', error);
    return json({ error: 'Coś poszło nie tak po naszej stronie. Spróbuj za chwilę.' }, 500);
  }

  await stores.leads.setJSON(`lead/${record.id}`, record, { metadata: { createdAt: record.created_at } });
  await stores.reports.setJSON(`report/${record.id}`, { id: record.id, status: 'pending', url: record.url, createdAt: record.created_at }, { metadata: { createdAt: record.created_at } });

  // The lead goes to the database first, so it is not lost if the audit itself fails.
  const sent = await sendEvent(leadCreated(record));
  if (sent.ok) {
    record.delivered.lead_created = true;
    record.lead_id = sent.leadId;
    await stores.leads.setJSON(`lead/${record.id}`, record, { metadata: { createdAt: record.created_at } });
  }

  // Background functions answer 202 at once and may run up to 15 minutes.
  const runUrl = new URL('/.netlify/functions/audit-run-background', req.url);
  await fetch(runUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: record.id }) }).catch((error) =>
    console.error('audit-start: background call failed', error.message),
  );
  return json({ id: record.id }, 202);
};

export const config = { path: '/api/audyt', method: 'POST' };
