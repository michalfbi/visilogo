import { openStores } from '../audit/store.mjs';

/*
 * GET /api/audyt/:id         the report (no contact data), or { status: 'pending' }
 * GET /api/audyt/:id/zrzut   the phone screenshot as JPEG
 * Ids are 16 random characters, so a report is only found by someone who has its link.
 */
const json = (body, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache, 'x-robots-tag': 'noindex' } });

export default async (req, context) => {
  const { id, part } = context.params;
  if (!/^[A-Za-z0-9_-]{10,40}$/.test(id || '')) return json({ error: 'Nie ma takiego raportu.' }, 404);
  const { reports } = openStores();

  if (part === 'zrzut') {
    const shot = await reports.get(`shot/${id}`, { type: 'json' });
    const match = /^data:(image\/[a-z]+);base64,(.+)$/.exec(shot?.data || '');
    if (!match) return new Response('Not found', { status: 404 });
    return new Response(Buffer.from(match[2], 'base64'), {
      headers: { 'content-type': match[1], 'cache-control': 'private, max-age=86400', 'x-robots-tag': 'noindex' },
    });
  }

  const report = await reports.get(`report/${id}`, { type: 'json' });
  if (!report) return json({ error: 'Nie ma takiego raportu albo minął czas jego przechowywania.' }, 404);
  if (report.status === 'pending' || report.status === 'running') return json({ id, status: 'pending', url: report.url });
  return json(report, 200, 'private, max-age=60');
};

export const config = { path: ['/api/audyt/:id', '/api/audyt/:id/:part'], method: 'GET' };
