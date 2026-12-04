// "Audyt strony w 60 sekund": page copy, industry variants for ads, and the consent texts.
// Consent wording comes from W5 (w5-prawo-i-pomiar.md, sections 1.1 and 1.2, v1 of 4.12.2026)
// and must match netlify/audit/consent.mjs word for word (tests/audit.test.mjs checks it).
// A change of wording is a new version id.

export const AUDIT_PATH = '/audyt-strony';
export const REPORT_PATH = '/raport-audytu';

export const AUDIT_MARKETING_VERSION = 'mkt-email-v1';
export const AUDIT_MARKETING_TEXT =
  'Chcę dostawać od VisiLogo (Michał Pakuła) e-maile z informacjami o usługach: tworzeniu, naprawie i opiece nad stronami internetowymi, w tym do 4 wiadomości w ciągu 10 dni po raporcie z zaproszeniem na bezpłatną konsultację. Zgodę mogę cofnąć w każdej chwili linkiem w każdej wiadomości.';
// Shown under the button. Not a consent: information about the service and the data controller.
export const AUDIT_INFO_TEXT =
  'Wysyłając formularz, zamawiasz bezpłatny raport z audytu podanej strony. Wyślemy go na Twój e-mail. Raport przygotowuje automat z pomocą sztucznej inteligencji, a jego wynik nie jest dla Ciebie wiążący. Administratorem danych jest Michał Pakuła (VisiLogo). Szczegóły: regulamin audytu i polityka prywatności.';

export const AUDIT_CHECKS = [
  ['Szybkość na telefonie', 'Pomiar Google PageSpeed: ile czeka klient, zanim zobaczy ofertę.'],
  ['Pierwszy ekran oczami klienta', 'Czy od razu widać, czym się zajmujesz, numer telefonu i przycisk kontaktu.'],
  ['Kontakt', 'Klikalny telefon, formularz, link do wyceny.'],
  ['Podstawy Google', 'Tytuł i opis w wynikach, dane firmy, kłódka HTTPS.'],
  ['Konkurencja', 'Opcjonalnie: szybkość Twojej strony na tle jednego konkurenta.'],
];

export const AUDIT_GETS = [
  '3 najważniejsze problemy, opisane zwykłym językiem',
  'Szacunek godzin pracy potrzebnych na poprawki',
  'Pakiet z cennika VisiLogo dopasowany do wyniku',
  'Raport pod własnym linkiem, do zapisania jako PDF',
];

// Pages for ads: the same form with copy for one industry. Keys are the URL slugs.
export const AUDIT_INDUSTRIES = {
  'gabinety-stomatologiczne': {
    industry: 'stomatologia',
    crumb: 'Gabinety stomatologiczne',
    title: 'Czy strona Twojego gabinetu umawia pacjentów?',
    lead: 'Pacjent z bólem zęba szuka gabinetu na telefonie i dzwoni do pierwszego, u którego od razu widzi numer. Sprawdź w minutę, co widzi na Twojej stronie.',
    seoTitle: 'Darmowy audyt strony gabinetu stomatologicznego | VisiLogo',
    seoDescription: 'Bezpłatny audyt strony gabinetu stomatologicznego w 60 sekund: szybkość na telefonie, widoczny numer i zapisy, 3 najważniejsze problemy i cena poprawek.',
    points: ['Czy numer do rejestracji widać bez przewijania', 'Czy cennik i zakres zabiegów są łatwe do znalezienia', 'Jak szybko strona otwiera się na telefonie'],
  },
  'warsztaty-samochodowe': {
    industry: 'motoryzacja',
    crumb: 'Warsztaty i motoryzacja',
    title: 'Czy strona Twojego warsztatu zamienia wejścia w telefony?',
    lead: 'Kierowca z awarią szuka warsztatu na telefonie, często przy drodze. Liczy się to, czy od razu widzi, co naprawiasz, gdzie jesteś i jak zadzwonić. Sprawdź to w minutę.',
    seoTitle: 'Darmowy audyt strony warsztatu samochodowego | VisiLogo',
    seoDescription: 'Bezpłatny audyt strony warsztatu lub komisu w 60 sekund: szybkość na telefonie, klikalny numer, dojazd, 3 najważniejsze problemy i cena poprawek.',
    points: ['Czy numer da się kliknąć i zadzwonić od razu', 'Czy z pierwszego ekranu wynika, co naprawiasz', 'Jak szybko strona otwiera się na telefonie'],
  },
  'uslugi-lokalne': {
    industry: 'usługi lokalne',
    crumb: 'Usługi lokalne',
    title: 'Czy Twoja strona zamienia odwiedzających w klientów?',
    lead: 'Fryzjer, hydraulik, biuro rachunkowe czy fizjoterapeuta: klient z okolicy wybiera w kilka sekund, na telefonie. Sprawdź w minutę, co widzi na Twojej stronie.',
    seoTitle: 'Darmowy audyt strony firmy usługowej | VisiLogo',
    seoDescription: 'Bezpłatny audyt strony lokalnej firmy usługowej w 60 sekund: szybkość na telefonie, kontakt, widoczność w Google, 3 najważniejsze problemy i cena poprawek.',
    points: ['Czy od razu widać, jaką usługę oferujesz i gdzie', 'Czy kontakt jest pod ręką na pierwszym ekranie', 'Jak szybko strona otwiera się na telefonie'],
  },
};
