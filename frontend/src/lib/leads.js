import { WEBHOOK_URL } from './site';
import { attributionFields, sourceLabel } from './attribution';
import { trackLead, trackTool } from './tracking';

const newEventId = () => {
  try {
    return window.crypto.randomUUID();
  } catch (error) {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
};

/* Every form posts the same shape to one webhook, with the source of the visit attached. */
const post = (payload) => {
  const source = sourceLabel();
  // The source is folded into the message too, so it shows up wherever the message is read.
  const message = [payload.message, source && `Źródło: ${source}`].filter(Boolean).join('\n');
  return fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // The address goes without its query string: campaign labels travel in their own fields, click identifiers not at all.
    body: JSON.stringify({ page_url: `${window.location.origin}${window.location.pathname}`, ...payload, message, ...attributionFields() }),
  });
};

/* Contact form and plan inquiries. Throws when the webhook refuses, so the form can say so. */
export const sendLead = async (payload) => {
  // The same id goes to the webhook and to the pixel, so a server-side copy of the event can be matched later.
  const eventId = newEventId();
  const { track_extra: trackExtra, ...fields } = payload;
  const response = await post({ ...fields, event_id: eventId });
  if (!response.ok) throw new Error(`Lead webhook returned ${response.status}`);
  trackLead(payload.form_type, eventId, trackExtra);
};

/* Free tools: sent in the background, the tool works whether or not the webhook answers. */
export const sendToolLead = (toolName, payload, { leftContact = true } = {}) => {
  post(payload).catch((error) => console.error('Lead webhook error', error));
  trackTool(toolName, leftContact);
};
