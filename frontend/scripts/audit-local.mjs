#!/usr/bin/env node
/*
 * Runs the website audit on the command line, without Netlify, for testing and for
 * checking a batch of real sites before launch.
 *
 *   node scripts/audit-local.mjs https://firma.pl [https://konkurent.pl]
 *   node scripts/audit-local.mjs --list urls.txt --out wyniki/
 *
 * Speed: PageSpeed Insights API when PAGESPEED_API_KEY is set, otherwise a local
 * Lighthouse (LIGHTHOUSE_BIN=path/to/lighthouse, CHROME_PATH=path/to/chrome).
 * AI review: only when ANTHROPIC_API_KEY is set. Events are printed, never sent.
 */
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';
import { runAudit } from '../netlify/audit/pipeline.mjs';
import { runPageSpeed, summarizeLighthouse } from '../netlify/audit/pagespeed.mjs';
import { auditReady } from '../netlify/audit/events.mjs';
import { newAuditId } from '../netlify/audit/start.mjs';

const run = promisify(execFile);

const localLighthouse = async (url, categories) => {
  const bin = process.env.LIGHTHOUSE_BIN || 'lighthouse';
  const args = [url, '--output=json', '--quiet', '--locale=pl', '--max-wait-for-load=45000', '--chrome-flags=--headless=new --no-sandbox', ...categories.map((c) => `--only-categories=${c}`)];
  const { stdout } = await run(bin, args, { maxBuffer: 64 * 1024 * 1024, timeout: 120000 });
  return JSON.parse(stdout);
};

const speed = (categories) => async (url) =>
  summarizeLighthouse(process.env.PAGESPEED_API_KEY ? await runPageSpeed(url, { categories }) : await localLighthouse(url, categories));

const auditOne = async (url, competitor) => {
  const record = { id: newAuditId(), url, competitor_url: competitor || '', email: 'test@example.com', created_at: new Date().toISOString() };
  const { report, screenshot } = await runAudit(record, {
    pageSpeed: speed(['performance', 'accessibility', 'best-practices', 'seo']),
    competitorSpeed: speed(['performance']),
    log: { warn: (...a) => console.error('  !', ...a), error: (...a) => console.error('  !!', ...a) },
  });
  return { report, screenshot, event: auditReady(record, report) };
};

const args = process.argv.slice(2);
if (args[0] === '--list') {
  const urls = (await readFile(args[1], 'utf8')).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  const outDir = args[3] || 'audit-results';
  await mkdir(outDir, { recursive: true });
  const rows = [];
  for (const url of urls) {
    const t0 = Date.now();
    try {
      const { report, screenshot } = await auditOne(url);
      const name = new URL(report.url).hostname.replace(/^www\./, '');
      await writeFile(path.join(outDir, `${name}.json`), JSON.stringify(report, null, 2));
      if (screenshot) await writeFile(path.join(outDir, `${name}.jpg`), Buffer.from(screenshot.split(',')[1], 'base64'));
      rows.push([name, report.score, report.pagespeed?.scores.performance ?? '-', report.top.map((i) => i.id).join(' '), report.hours, report.plan.name, `${Math.round((Date.now() - t0) / 1000)}s`]);
      console.error(`ok ${name} ${Math.round((Date.now() - t0) / 1000)}s`);
    } catch (error) {
      rows.push([url, 'BŁĄD', error.message]);
      console.error(`fail ${url}: ${error.message}`);
    }
  }
  const tsv = [['strona', 'ocena', 'pagespeed', 'top3', 'godziny', 'pakiet', 'czas'], ...rows].map((r) => r.join('\t')).join('\n');
  await writeFile(path.join(outDir, 'podsumowanie.tsv'), `${tsv}\n`);
  console.log(tsv);
} else if (args[0]) {
  const { report, event } = await auditOne(args[0], args[1]);
  console.log(JSON.stringify({ report, event }, null, 2));
} else {
  console.error('Użycie: node scripts/audit-local.mjs <adres> [adres konkurenta] | --list plik.txt --out katalog');
  process.exit(1);
}
