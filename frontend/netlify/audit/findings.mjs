/*
 * Turns measured facts into the report: every problem, the three that matter most,
 * the hours of work, the matching plan and one overall score.
 * Every sentence states something we measured or saw, with its number. No guesses.
 *
 * Plan ids, names and prices mirror frontend/src/data/offer.js (checked by tests/audit.test.mjs).
 */
export const PLANS = {
  'szybka-naprawa': { id: 'szybka-naprawa', name: 'Szybka naprawa', price: 'od 290 zł netto', href: '/zamowienie/szybka-naprawa' },
  'pakiet-godzin': { id: 'pakiet-godzin', name: 'Pakiet 5 godzin', price: '690 zł netto', href: '/zamowienie/pakiet-godzin' },
  'naprawa-i-przyspieszenie': { id: 'naprawa-i-przyspieszenie', name: 'Naprawa i przyspieszenie', price: '1 190 zł netto', href: '/zamowienie/naprawa-i-przyspieszenie' },
  'strona-wizytowka': { id: 'strona-wizytowka', name: 'Nowa strona', price: 'od 1 900 zł netto', href: '/strony-internetowe-kielce' },
  opieka: { id: 'opieka', name: 'Opieka', price: '149 zł netto miesięcznie', href: '/zamowienie/opieka' },
};

// Segments of the shared lead contract.
const SEGMENT = {
  'szybka-naprawa': 'naprawa',
  'pakiet-godzin': 'Pakiet 5 godzin',
  'naprawa-i-przyspieszenie': 'naprawa',
  'strona-wizytowka': 'nowa strona',
  opieka: 'opieka',
};

const fmt = (n) => String(n).replace('.', ',');

/* Each rule: when it applies, and what it says. severity 3 = loses customers now, 1 = worth fixing. */
const RULES = [
  {
    id: 'site_down',
    when: ({ page }) => !page.ok,
    severity: 3,
    hours: 1,
    area: 'Działanie',
    title: 'Strona nie otwiera się poprawnie',
    detail: ({ page }) =>
      page.error === 'timeout'
        ? 'Strona nie odpowiedziała w ciągu 10 sekund. Większość osób na telefonie nie czeka tak długo.'
        : `Serwer odpowiedział błędem${page.status ? ` ${page.status}` : ''} zamiast strony.`,
    fix: 'Znaleźć przyczynę (serwer, domena, certyfikat) i przywrócić działanie strony.',
  },
  {
    id: 'no_https',
    when: ({ page, psi }) => (page.ok && page.finalUrl?.startsWith('http:')) || psi?.flags.notHttps,
    severity: 3,
    hours: 1,
    area: 'Bezpieczeństwo',
    title: 'Strona nie ma kłódki (HTTPS)',
    detail: () => 'Przeglądarka oznacza stronę jako „Niezabezpieczona”. Część klientów rezygnuje, zanim przeczyta ofertę, a Google pokazuje takie strony niżej.',
    fix: 'Włączyć certyfikat SSL i przekierować wszystkie adresy na https.',
  },
  {
    id: 'no_viewport',
    when: ({ page, html, psi }) => page.ok && (psi ? psi.flags.noViewport : !html.hasViewport),
    severity: 3,
    hours: 6,
    area: 'Telefon',
    title: 'Strona nie dopasowuje się do telefonu',
    detail: () => 'Na telefonie widać pomniejszoną wersję strony z komputera: tekst jest drobny, a klient musi powiększać ekran palcami.',
    fix: 'Przebudować układ tak, żeby dopasowywał się do szerokości telefonu.',
  },
  {
    id: 'slow',
    when: ({ psi }) => psi && psi.scores.performance !== null && psi.scores.performance < 50,
    severity: 3,
    hours: 3,
    area: 'Szybkość',
    title: 'Strona ładuje się wolno na telefonie',
    detail: ({ psi }) =>
      `Google PageSpeed daje stronie ${psi.scores.performance}/100 na telefonie${psi.metrics.lcpS ? `, a główna treść pojawia się po ${fmt(psi.metrics.lcpS)} s (dobry wynik to do 2,5 s)` : ''}. Część osób zamyka stronę, zanim cokolwiek zobaczy.`,
    fix: 'Zmniejszyć zdjęcia, opóźnić zbędne skrypty i włączyć pamięć podręczną.',
  },
  {
    id: 'medium_speed',
    when: ({ psi }) => psi && psi.scores.performance !== null && psi.scores.performance >= 50 && psi.scores.performance < 80,
    severity: 2,
    hours: 2,
    area: 'Szybkość',
    title: 'Strona mogłaby ładować się szybciej',
    detail: ({ psi }) =>
      `Google PageSpeed daje stronie ${psi.scores.performance}/100 na telefonie${psi.metrics.lcpS ? `, główna treść pojawia się po ${fmt(psi.metrics.lcpS)} s (dobry wynik to do 2,5 s)` : ''}.`,
    fix: 'Zmniejszyć zdjęcia i skrypty, które spowalniają pierwsze wyświetlenie.',
  },
  {
    id: 'heavy_images',
    when: ({ psi }) => psi && psi.imageSavingsKb >= 400 && (psi.scores.performance ?? 100) < 90,
    severity: 1,
    hours: 1,
    area: 'Szybkość',
    title: 'Zdjęcia są cięższe, niż muszą',
    detail: ({ psi }) => `Według Google na samych zdjęciach można zaoszczędzić około ${psi.imageSavingsKb >= 1024 ? `${fmt(Math.round(psi.imageSavingsKb / 102.4) / 10)} MB` : `${psi.imageSavingsKb} KB`} danych przy każdym wejściu z telefonu.`,
    fix: 'Przeskalować zdjęcia i zapisać je w nowoczesnym formacie (WebP).',
  },
  {
    id: 'business_unclear',
    when: ({ ai }) => ai && ai.confidence === 'wysoka' && !ai.obstruction && !ai.business_clear,
    severity: 2,
    hours: 2,
    area: 'Pierwsze wrażenie',
    title: 'Z pierwszego ekranu nie wynika, czym zajmuje się firma',
    detail: () => 'Na pierwszym ekranie telefonu nie ma zdania, które mówi, jaką usługę oferujecie. Klient z reklamy czy z Google ma na to kilka sekund.',
    fix: 'Dodać na górze jedno zdanie: co robicie, dla kogo i gdzie.',
  },
  {
    id: 'no_cta_first_screen',
    when: ({ ai }) => ai && ai.confidence === 'wysoka' && !ai.obstruction && !ai.contact_button_visible && !ai.phone_visible,
    severity: 2,
    hours: 0.5,
    area: 'Kontakt',
    title: 'Na pierwszym ekranie nie ma kontaktu',
    detail: () => 'Na pierwszym ekranie telefonu nie widać ani numeru, ani przycisku kontaktu. Klient musi go szukać.',
    fix: 'Dodać na górze przycisk „Zadzwoń” i przycisk do formularza.',
  },
  {
    id: 'popup_blocks',
    when: ({ ai }) => ai && ai.obstruction,
    severity: 2,
    hours: 1,
    area: 'Pierwsze wrażenie',
    title: 'Okno zasłania pierwszy ekran',
    detail: () => 'Na telefonie większą część pierwszego ekranu zasłania okno (np. cookies albo powiadomienie), więc klient najpierw widzi je, a nie ofertę.',
    fix: 'Zmniejszyć okno do paska na dole ekranu.',
  },
  {
    id: 'no_phone',
    when: ({ page, html }) => page.ok && html.telLinks === 0 && !html.phoneInText,
    severity: 2,
    hours: 0.5,
    area: 'Kontakt',
    title: 'Na stronie głównej nie ma numeru telefonu',
    detail: () => 'W treści strony głównej nie znaleźliśmy numeru telefonu. Klient, który chce zadzwonić od razu, musi szukać go na innych podstronach albo w Google.',
    fix: 'Dodać numer w nagłówku i w stopce, jako link do dzwonienia.',
  },
  {
    id: 'phone_not_clickable',
    when: ({ page, html }) => page.ok && html.telLinks === 0 && Boolean(html.phoneInText),
    severity: 2,
    hours: 0.5,
    area: 'Kontakt',
    title: 'Numeru telefonu nie da się kliknąć',
    detail: ({ html }) => `Numer ${html.phoneInText} jest na stronie zwykłym tekstem. Na telefonie klient musi go przepisać, zamiast nacisnąć i zadzwonić.`,
    fix: 'Zamienić numer na link do dzwonienia (tel:).',
  },
  {
    id: 'no_contact_path',
    when: ({ page, html }) => page.ok && html.contactForms === 0 && html.contactLinks === 0 && html.mailLinks === 0,
    severity: 2,
    hours: 2,
    area: 'Kontakt',
    title: 'Brak formularza i linku do kontaktu',
    detail: () => 'Na stronie głównej nie znaleźliśmy formularza ani linku do kontaktu czy wyceny. Osoby, które wolą napisać niż dzwonić, nie mają jak.',
    fix: 'Dodać krótki formularz (imię, telefon, wiadomość) i link do niego w menu.',
  },
  {
    id: 'small_fonts',
    when: ({ psi }) => psi && psi.flags.smallFonts && !psi.flags.noViewport,
    severity: 1,
    hours: 1,
    area: 'Telefon',
    title: 'Tekst jest za mały na telefonie',
    detail: () => 'Google zgłasza, że duża część tekstu jest za drobna, żeby wygodnie czytać ją na telefonie.',
    fix: 'Powiększyć tekst i odstępy w wersji na telefon.',
  },
  {
    id: 'small_tap_targets',
    when: ({ psi }) => psi && psi.flags.smallTapTargets && !psi.flags.noViewport,
    severity: 1,
    hours: 1,
    area: 'Telefon',
    title: 'Przyciski i linki są za małe dla palca',
    detail: () => 'Google zgłasza przyciski lub linki, które są za małe albo za blisko siebie, więc łatwo kliknąć nie to, co trzeba.',
    fix: 'Powiększyć przyciski i odsunąć linki od siebie.',
  },
  {
    id: 'missing_meta',
    when: ({ page, html }) => page.ok && (!html.title || !html.description),
    severity: 1,
    hours: 0.5,
    area: 'Google',
    title: html => (html && !html.title ? 'Strona nie ma tytułu dla Google' : 'Strona nie ma opisu dla Google'),
    detail: ({ html }) =>
      !html.title
        ? 'Strona nie ma tytułu, więc Google sam wybiera, co pokazać w wynikach wyszukiwania.'
        : 'Strona nie ma opisu (meta description), więc Google sam wybiera fragment tekstu pod linkiem w wynikach.',
    fix: 'Napisać tytuł i opis z nazwą usługi i miasta.',
  },
  {
    id: 'old_copyright',
    when: ({ page, html }) => page.ok && html.copyrightOld,
    severity: 1,
    hours: 0.25,
    area: 'Pierwsze wrażenie',
    title: ({ html }) => `W stopce widnieje rok ${html.copyrightYear}`,
    detail: ({ html }) => `Stopka podaje rok ${html.copyrightYear}. Klient może uznać, że strona, a może i firma, nie jest już prowadzona.`,
    fix: 'Ustawić w stopce bieżący rok, najlepiej automatycznie.',
  },
  {
    id: 'console_errors',
    when: ({ psi }) => psi && psi.flags.consoleErrors,
    severity: 1,
    hours: 1,
    area: 'Działanie',
    title: 'Na stronie występują błędy skryptów',
    detail: () => 'Przeglądarka zapisuje błędy podczas ładowania strony. Zwykle oznacza to, że któryś element (formularz, mapa, galeria) może nie działać.',
    fix: 'Sprawdzić błędy w konsoli i poprawić albo usunąć skrypty, które je powodują.',
  },
  {
    id: 'no_local_schema',
    when: ({ page, html }) => page.ok && !html.hasLocalSchema,
    severity: 1,
    hours: 1,
    area: 'Google',
    title: 'Google nie dostaje danych firmy z kodu strony',
    detail: () => 'Strona nie ma danych strukturalnych firmy (nazwa, adres, telefon, godziny), które pomagają Google połączyć ją z wizytówką i pokazać w wynikach lokalnych.',
    fix: 'Dodać dane strukturalne LocalBusiness.',
  },
  {
    id: 'low_seo',
    when: ({ psi }) => psi && psi.scores.seo !== null && psi.scores.seo < 80,
    severity: 1,
    hours: 1,
    area: 'Google',
    title: 'Podstawy pozycjonowania do poprawy',
    detail: ({ psi }) => `Test Google dla podstaw pozycjonowania daje ${psi.scores.seo}/100.`,
    fix: 'Poprawić elementy, które zgłasza test (tytuły, opisy, linki, indeksowanie).',
  },
];

const resolve = (value, facts) => (typeof value === 'function' ? value(facts) : value);

export const collectIssues = (facts) =>
  RULES.filter((rule) => {
    try {
      return Boolean(rule.when(facts));
    } catch (error) {
      return false;
    }
  }).map((rule) => ({
    id: rule.id,
    severity: rule.severity,
    hours: rule.hours,
    area: rule.area,
    title: resolve(rule.title, rule.id === 'missing_meta' ? facts.html : facts),
    detail: resolve(rule.detail, facts),
    fix: rule.fix,
  }));

const roundHalf = (h) => Math.ceil(h * 2) / 2;

export const pickPlan = (issues) => {
  const ids = new Set(issues.map((i) => i.id));
  const hours = roundHalf(issues.reduce((sum, i) => sum + i.hours, 0));
  const serious = issues.filter((i) => i.severity >= 2).length;
  let planId;
  let why;
  if (!issues.length) {
    planId = 'opieka';
    why = 'Strona jest w dobrym stanie. Opieka pilnuje, żeby tak zostało: aktualizacje, kopie zapasowe i reakcja na awarie.';
  } else if (ids.has('site_down')) {
    planId = 'szybka-naprawa';
    why = 'Najpierw trzeba przywrócić działanie strony. Po diagnozie podamy dokładną cenę.';
  } else if (ids.has('no_viewport')) {
    planId = 'strona-wizytowka';
    why = 'Strona nie jest przygotowana na telefony, a z telefonów wchodzi większość klientów. Przy takim zakresie nowa strona zwykle wychodzi korzystniej niż przeróbki.';
  } else if (ids.has('slow') || (serious >= 3 && hours > 5)) {
    planId = 'naprawa-i-przyspieszenie';
    why = 'Ten pakiet obejmuje przyspieszenie strony, poprawki na telefonie i do 5 usterek, z raportem „przed i po” z Google PageSpeed.';
  } else if (hours <= 1 && issues.length <= 2) {
    planId = 'szybka-naprawa';
    why = 'To drobne poprawki. Wystarczy jednorazowa naprawa.';
  } else if (hours <= 5) {
    planId = 'pakiet-godzin';
    why = `Poprawki z raportu zajmą około ${fmt(hours)} h, więc mieszczą się w Pakiecie 5 godzin. Niewykorzystany czas zostaje na kolejne zmiany przez 6 miesięcy.`;
  } else {
    planId = 'naprawa-i-przyspieszenie';
    why = 'Poprawek jest sporo, więc korzystniej wychodzi pakiet ze stałą ceną niż rozliczenie godzinowe.';
  }
  return { plan: PLANS[planId], segment: SEGMENT[planId], hours, why };
};

/* One number for the front page of the report: speed, first screen and contact, basics. */
export const overallScore = ({ page, psi, issues }) => {
  if (!page.ok) return 0;
  const perf = psi?.scores.performance ?? 60;
  const penalty = issues.reduce((sum, i) => sum + (i.severity === 3 ? 14 : i.severity === 2 ? 8 : 3), 0);
  const basics = Math.max(0, 100 - penalty);
  return Math.max(1, Math.min(100, Math.round(perf * 0.4 + basics * 0.6)));
};

const SEVERITY_ORDER = (a, b) => b.severity - a.severity || b.hours - a.hours;

export const buildFindings = (facts) => {
  const issues = collectIssues(facts).sort(SEVERITY_ORDER);
  const { plan, segment, hours, why } = pickPlan(issues);
  return {
    score: overallScore({ ...facts, issues }),
    top: issues.slice(0, 3),
    other: issues.slice(3, 9),
    hours,
    plan: { ...plan, why },
    segment,
  };
};
