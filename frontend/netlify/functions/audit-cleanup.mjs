import { openStores } from '../audit/store.mjs';

/*
 * Daily clean-up, per W5 retention (w5-prawo-i-pomiar.md, section 2.5):
 * screenshots after 30 days, reports after 12 months, contact records after 30 days
 * (by then W1's database holds them), counters after 3 days.
 */
const DAY = 24 * 60 * 60 * 1000;
const RULES = [
  ['reports', 'shot/', 30],
  ['reports', 'report/', 365],
  ['leads', 'lead/', 30],
];

const ageDays = (iso, now) => (iso ? (now - new Date(iso).getTime()) / DAY : Infinity);

export default async () => {
  const stores = openStores();
  const now = Date.now();
  let removed = 0;
  for (const [store, prefix, maxDays] of RULES) {
    const { blobs } = await stores[store].list({ prefix });
    for (const { key } of blobs) {
      const meta = await stores[store].getMetadata(key);
      if (ageDays(meta?.metadata?.createdAt, now) > maxDays) {
        await stores[store].delete(key);
        removed += 1;
      }
    }
  }
  const { blobs } = await stores.limits.list();
  for (const { key } of blobs) {
    const day = key.split('/')[1];
    if (ageDays(day, now) > 3) {
      await stores.limits.delete(key);
      removed += 1;
    }
  }
  console.log('audit-cleanup removed', removed);
};

export const config = { schedule: '@daily' };
