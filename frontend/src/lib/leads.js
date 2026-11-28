import { WEBHOOK_URL } from './site';

/* Every form on the site posts the same shape to one webhook. */
export const sendLead = async (payload) => {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page_url: window.location.href, ...payload }),
  });
  if (!response.ok) throw new Error(`Lead webhook returned ${response.status}`);
};
