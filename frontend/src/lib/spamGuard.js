import { useRef } from 'react';

/*
 * Spam guard without a visible captcha: a hidden field real visitors never fill,
 * plus a minimum time between page load and submit. Bots trip one or the other.
 */
// The name must not look like anything a browser autofills. The old name, company_site, could be
// filled with the visitor's company by phone or Chrome autofill, and the form then dropped a real inquiry.
export const HONEYPOT_NAME = 'extra_note_2';
const MIN_MS = 2500;

export const useSpamGuard = () => {
  const openedAt = useRef(Date.now());
  const isBot = (form) => {
    const trap = form?.elements?.[HONEYPOT_NAME];
    return Boolean(trap && trap.value) || Date.now() - openedAt.current < MIN_MS;
  };
  return { isBot };
};
