/*
 * Texts shown on the audit form, with the version ids the lead database stores.
 * Source: /mnt/project-files/pozyskiwanie/w5-prawo-i-pomiar.md, sections 1.1 and 1.2 (W5, v1, 4.12.2026).
 * The same strings live in frontend/src/data/audit.js; tests/audit.test.mjs checks they match.
 * A change of wording is a new version, set by W5.
 */
export const INFO_VERSION = 'site-audit-info-v1';
export const MARKETING_VERSION = 'mkt-email-v1';

export const MARKETING_TEXT =
  'Chcę dostawać od VisiLogo (Michał Pakuła) e-maile z informacjami o usługach: tworzeniu, naprawie i opiece nad stronami internetowymi, w tym do 4 wiadomości w ciągu 10 dni po raporcie z zaproszeniem na bezpłatną konsultację. Zgodę mogę cofnąć w każdej chwili linkiem w każdej wiadomości.';

export const INFO_TEXT =
  'Wysyłając formularz, zamawiasz bezpłatny raport z audytu podanej strony. Wyślemy go na Twój e-mail. Raport przygotowuje automat z pomocą sztucznej inteligencji, a jego wynik nie jest dla Ciebie wiążący. Administratorem danych jest Michał Pakuła (VisiLogo). Szczegóły: regulamin audytu i polityka prywatności.';
