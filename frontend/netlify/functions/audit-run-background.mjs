import { openStores } from '../audit/store.mjs';
import { runAudit } from '../audit/pipeline.mjs';
import { takeAiSlot } from '../audit/limits.mjs';
import { auditReady, leadCreated, sendEvent } from '../audit/events.mjs';

/*
 * Runs one audit. Called by audit-start with { id }. It only works on a record that is still
 * pending, so calling it from outside cannot start extra work or touch finished reports.
 */
export default async (req) => {
  const { id } = await req.json().catch(() => ({}));
  if (!id || !/^[A-Za-z0-9_-]{10,40}$/.test(id)) return;
  const stores = openStores();
  const record = await stores.leads.get(`lead/${id}`, { type: 'json' });
  if (!record || record.status !== 'pending') return;
  record.status = 'running';
  await stores.leads.setJSON(`lead/${id}`, record, { metadata: { createdAt: record.created_at } });

  let report;
  try {
    const result = await runAudit(record, { allowAi: () => takeAiSlot(stores.limits) });
    report = result.report;
    if (result.screenshot) await stores.reports.setJSON(`shot/${id}`, { data: result.screenshot }, { metadata: { createdAt: record.created_at } });
  } catch (error) {
    console.error('audit-run', id, error);
    report = { id, status: 'failed', url: record.url, createdAt: record.created_at, finishedAt: new Date().toISOString(), error: 'Nie udało się przeprowadzić audytu tej strony.' };
  }
  await stores.reports.setJSON(`report/${id}`, report, { metadata: { createdAt: record.created_at } });

  // Retry lead.created if the first send failed, then report audit.ready.
  if (!record.delivered.lead_created) {
    const sent = await sendEvent(leadCreated(record));
    record.delivered.lead_created = sent.ok;
    record.lead_id = record.lead_id || sent.leadId;
  }
  if (report.status === 'ready') {
    const sent = await sendEvent(auditReady(record, report, { leadId: record.lead_id }));
    record.delivered.audit_ready = sent.ok;
  }
  record.status = report.status;
  await stores.leads.setJSON(`lead/${id}`, record, { metadata: { createdAt: record.created_at } });
};
