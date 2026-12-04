#!/usr/bin/env node
/*
 * Batch check before launch: orders audits on a deployed site (a deploy preview) and
 * collects the reports, so the quality of 20 real reports can be judged at once.
 *
 *   AUDIT_TEST_TOKEN=… node scripts/audit-batch.mjs https://deploy-preview-3--visilogo.netlify.app urls.txt wyniki/
 *
 * The token must equal AUDIT_TEST_TOKEN in Netlify. Leads from it reach the database as source "test".
 * Runs 3 audits at a time. Writes one JSON per site and podsumowanie.tsv (site, seconds, score, top 3, plan, links).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [base, listFile, outDir = 'audit-batch'] = process.argv.slice(2);
const token = process.env.AUDIT_TEST_TOKEN;
if (!base || !listFile || !token) {
  console.error('Użycie: AUDIT_TEST_TOKEN=… node scripts/audit-batch.mjs <adres podglądu> <plik z adresami> [katalog]');
  process.exit(1);
}
const urls = (await readFile(listFile, 'utf8')).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
await mkdir(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const one = async (url) => {
  const t0 = Date.now();
  const res = await fetch(`${base}/api/audyt`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-audit-test': token },
    body: JSON.stringify({ url, email: 'test-audytu@visilogo.com', consent_marketing: false, elapsed_ms: 10000, page_url: `${base}/audyt-strony` }),
  });
  const { id, error } = await res.json();
  if (!id) return [url, 'BŁĄD', error || res.status];
  for (;;) {
    await sleep(4000);
    const report = await (await fetch(`${base}/api/audyt/${id}`)).json();
    if (report.status === 'pending' && Date.now() - t0 < 240000) continue;
    const secs = Math.round((Date.now() - t0) / 1000);
    await writeFile(path.join(outDir, `${new URL(report.url || `https://${url}`).hostname}.json`), JSON.stringify(report, null, 2));
    if (report.status !== 'ready') return [url, secs, report.status];
    return [url, secs, report.score, report.pagespeed?.scores.performance ?? '-', report.top.map((i) => i.title).join(' | '), report.plan.name, `${base}/raport-audytu?id=${id}`];
  }
};

const rows = [];
for (let i = 0; i < urls.length; i += 3) {
  const batch = await Promise.all(urls.slice(i, i + 3).map((u) => one(u).catch((e) => [u, 'BŁĄD', e.message])));
  batch.forEach((r) => console.log(r.join('\t')));
  rows.push(...batch);
}
const head = ['strona', 'sekundy', 'ocena', 'pagespeed', '3 problemy', 'pakiet', 'raport'];
await writeFile(path.join(outDir, 'podsumowanie.tsv'), `${[head, ...rows].map((r) => r.join('\t')).join('\n')}\n`);
