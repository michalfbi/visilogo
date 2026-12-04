import { getStore } from '@netlify/blobs';

/*
 * Storage in Netlify Blobs (comes with the site, no extra service):
 *   audit-reports  report/<id>  public part of the report (no contact data)   kept 12 months
 *                  shot/<id>    phone screenshots                            kept 30 days
 *   audit-leads    lead/<id>    contact data, consents, delivery state         until W1 confirms delivery, max 30 days
 *   audit-limits   ip/<day>/<hash>, day/<day>, ai/<day>                        counters, kept 3 days
 * Retention follows W5 section 2.5; netlify/functions/audit-cleanup.mjs enforces it daily.
 */
const NAMES = { reports: 'audit-reports', leads: 'audit-leads', limits: 'audit-limits' };

export const openStores = () =>
  Object.fromEntries(Object.entries(NAMES).map(([key, name]) => [key, getStore({ name, consistency: 'strong' })]));

/* Same surface as a Netlify Blobs store, kept in memory. For tests and the local CLI. */
export const memoryStore = () => {
  const data = new Map();
  return {
    data,
    async get(key, { type } = {}) {
      if (!data.has(key)) return null;
      const { value } = data.get(key);
      return type === 'json' ? JSON.parse(value) : value;
    },
    async getMetadata(key) {
      return data.has(key) ? { metadata: data.get(key).metadata } : null;
    },
    async setJSON(key, value, { metadata = {} } = {}) {
      data.set(key, { value: JSON.stringify(value), metadata });
    },
    async delete(key) {
      data.delete(key);
    },
    async list({ prefix = '' } = {}) {
      return { blobs: [...data.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) };
    },
  };
};

export const memoryStores = () => ({ reports: memoryStore(), leads: memoryStore(), limits: memoryStore() });
