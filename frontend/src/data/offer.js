// The whole offer in one file: what VisiLogo sells, for how much, and on what terms.
// Prices are net (PLN). Change a price here and every page follows.

export const services = [
  {
    id: 'nowa-strona',
    title: 'Nowa strona internetowa',
    description:
      'Strona wizytówka albo serwis z podstronami. Projekt pod Twoją branżę, treści ułożone pod klienta, wersja na telefon i podstawy widoczności w Google.',
    gain: 'Dostajesz stronę gotową do działania: z domeną, certyfikatem SSL, formularzem i statystykami.',
    price: 'od 1 900 zł netto',
    href: '/strony-internetowe',
    cta: 'Pakiety stron',
  },
  {
    id: 'naprawa',
    title: 'Naprawa strony',
    description:
      'Strona nie działa, wyświetla błąd, rozjeżdża się na telefonie albo ładuje się za długo? Najpierw bezpłatnie sprawdzamy przyczynę, potem podajemy cenę.',
    gain: 'Płacisz za naprawę, nie za szukanie. Na wykonaną naprawę dajemy 30 dni gwarancji.',
    price: 'od 199 zł netto',
    href: '/naprawa-stron-internetowych',
    cta: 'Jak naprawiamy',
  },
  {
    id: 'odswiezenie',
    title: 'Odświeżenie strony',
    description:
      'Strona działa, ale wygląda jak sprzed dziesięciu lat. Zostawiamy adres i treści, zmieniamy wygląd, układ i szybkość ładowania.',
    gain: 'Szybciej i taniej niż budowa od zera. Zachowujemy adresy podstron, żeby nie stracić widoczności w Google.',
    price: 'od 2 400 zł netto',
    href: '/naprawa-stron-internetowych#odswiezenie',
    cta: 'Zakres odświeżenia',
  },
  {
    id: 'opieka',
    title: 'Opieka nad stroną',
    description:
      'Aktualizacje, kopie zapasowe, monitoring i drobne zmiany w treści. Ktoś pilnuje strony, żebyś o awarii nie dowiadywał się od klienta.',
    gain: 'Stała miesięczna kwota zamiast nagłego rachunku za awarię.',
    price: 'od 249 zł netto miesięcznie',
    href: '/opieka-nad-strona',
    cta: 'Pakiety opieki',
  },
];

export const sitePlans = [
  {
    id: 'strona-wizytowka',
    name: 'Wizytówka',
    price: '1 900',
    fixed: true,
    range: 'jedna długa strona, do 6 sekcji',
    desc: 'Dla firm, które potrzebują prostej strony z ofertą i kontaktem.',
    meta: [
      ['Termin', '7–10 dni roboczych'],
      ['Poprawki', '2 rundy w cenie'],
    ],
    features: [
      'Strona na jednej podstronie, do 6 sekcji',
      'Projekt dopasowany do Twojej branży',
      'Wersja na telefon i tablet',
      'Formularz kontaktowy i przycisk „Zadzwoń”',
      'Mapa dojazdu i godziny otwarcia',
      'Certyfikat SSL i podpięcie domeny',
      'Podstawowe ustawienia pod Google',
      'Statystyki odwiedzin',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Zakres, cena i termin na piśmie' },
      { title: 'Projekt', desc: 'Pierwszy ekran do akceptacji' },
      { title: 'Start', desc: 'Domena, SSL i statystyki' },
    ],
  },
  {
    id: 'strona-firmowa',
    name: 'Strona firmowa',
    price: '3 490',
    fixed: true,
    highlight: true,
    range: 'do 6 podstron, każda kolejna od 250 zł',
    desc: 'Dla firm z kilkoma usługami, które chcą być znajdowane w Google.',
    meta: [
      ['Termin', '2–3 tygodnie'],
      ['Poprawki', '3 rundy w cenie'],
    ],
    features: [
      'Do 6 podstron: oferta, o firmie, realizacje, kontakt',
      'Osobna podstrona dla każdej głównej usługi',
      'Projekt pierwszego ekranu do akceptacji przed budową',
      'Wersja na telefon i tablet',
      'Formularze z powiadomieniem na e-mail',
      'Ustawienia pod wyszukiwania „usługa + miasto”',
      'Mapa strony i dane o firmie dla Google',
      'Statystyki odwiedzin i zapytań',
      'Certyfikat SSL i podpięcie domeny',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Zakres, cena i termin na piśmie' },
      { title: 'Struktura i projekt', desc: 'Układ podstron i pierwszy ekran' },
      { title: 'Budowa i start', desc: 'Adres testowy, poprawki, uruchomienie' },
    ],
  },
  {
    id: 'strona-rozbudowana',
    name: 'Strona rozbudowana',
    price: '6 900',
    range: 'zależnie od liczby podstron i integracji',
    desc: 'Dla firm z szeroką ofertą, rezerwacjami albo kilkoma lokalizacjami.',
    meta: [
      ['Termin', '4–6 tygodni'],
      ['Poprawki', '3 rundy w cenie'],
    ],
    features: [
      'Do 15 podstron oraz blog lub aktualności',
      'Teksty na całą stronę w cenie',
      'Rezerwacje, zapisy online lub kalkulator wyceny',
      'Galeria realizacji z podziałem na kategorie',
      'Połączenie formularzy z pocztą lub CRM',
      'Ustawienia pod Google dla każdej podstrony',
      'Wersja na telefon i tablet',
      '3 miesiące opieki nad stroną w cenie',
    ],
    steps: [
      { title: 'Rozmowa i plan', desc: 'Lista podstron i funkcji' },
      { title: 'Treści i projekt', desc: 'Teksty, układ, wygląd' },
      { title: 'Budowa i start', desc: 'Testy, poprawki, uruchomienie' },
    ],
  },
];

/* Repairs, priced as "Pogotowie stron" (approved 14.12.2026): three tiers by how bad it is.
   The same three cards show on /naprawa-stron-internetowych, /cennik and the Google Ads page /pogotowie-stron.
   The ids of the first two stay from the earlier plans, so their /zamowienie/ addresses keep working. */
export const repairPlans = [
  {
    id: 'szybka-naprawa',
    name: 'Szybka poprawka',
    price: '199',
    range: 'jedna drobna usterka',
    desc: 'Jedna rzecz przestała działać, reszta strony jest w porządku.',
    meta: [
      ['Termin', 'do 24 h roboczych'],
      ['Gwarancja', 'zwrot, jeśli nie zadziała'],
    ],
    features: [
      'Formularz, który nie wysyła wiadomości',
      'Rozjechany element albo błąd na jednej podstronie',
      'Ostrzeżenie „Niezabezpieczona” (certyfikat SSL)',
      'Kopia zapasowa przed zmianą i test po naprawie',
    ],
    steps: [
      { title: 'Zgłoszenie', desc: 'Adres strony i opis problemu' },
      { title: 'Diagnoza i cena', desc: 'Bezpłatnie, przed startem' },
      { title: 'Naprawa', desc: 'Kopia, poprawka, test' },
    ],
  },
  {
    id: 'naprawa-i-przyspieszenie',
    name: 'Naprawa',
    price: '490',
    highlight: true,
    range: 'kilka usterek albo błąd całej strony',
    desc: 'Strona działa źle: błąd po aktualizacji, biały ekran, bardzo wolne ładowanie.',
    meta: [
      ['Termin', '24–48 h'],
      ['Gwarancja', 'zwrot, jeśli nie zadziała'],
    ],
    features: [
      'Biały ekran i błędy po aktualizacji WordPressa lub wtyczek',
      'Do 5 usterek naraz',
      'Przyspieszenie ładowania i poprawki na telefonie',
      'Kopia zapasowa, test i krótki raport z naprawy',
    ],
    steps: [
      { title: 'Przegląd', desc: 'Lista usterek i pomiar szybkości' },
      { title: 'Naprawa', desc: 'Usterki, szybkość, widok na telefonie' },
      { title: 'Raport', desc: 'Co zmieniliśmy, wyniki przed i po' },
    ],
  },
  {
    id: 'ratunek-strony',
    name: 'Ratunek strony',
    price: '990',
    range: 'strona leży, włamanie, przeprowadzka',
    desc: 'Strona nie działa wcale, została zhakowana albo trzeba ją pilnie przenieść.',
    meta: [
      ['Start', 'w 24 h'],
      ['Termin', 'do 72 h'],
    ],
    features: [
      'Usunięcie wirusa, obcych reklam i przekierowań',
      'Odzyskanie dostępu do panelu i hostingu',
      'Przeniesienie niedziałającej strony na nowy hosting',
      'Zabezpieczenie strony po naprawie i raport',
    ],
    steps: [
      { title: 'Zabezpieczenie', desc: 'Kopia tego, co zostało' },
      { title: 'Ratunek', desc: 'Czyszczenie, dostęp, przeniesienie' },
      { title: 'Raport', desc: 'Co się stało i jak zabezpieczyliśmy' },
    ],
  },
];

/* The Google Ads landing page shows the same three tiers. */
export const rescuePlans = repairPlans;

/* A new look on the same content. Ordered through /zamowienie/odswiezenie-strony; listed with single repairs. */
export const refreshPlans = [
  {
    id: 'odswiezenie-strony',
    name: 'Odświeżenie strony',
    price: '2 400',
    range: 'zależnie od liczby podstron',
    desc: 'Strona działa, ale wygląda staro. Nowy wygląd na tych samych treściach.',
    meta: [
      ['Termin', '2–3 tygodnie'],
      ['Poprawki', '2 rundy w cenie'],
    ],
    features: [
      'Nowy projekt graficzny strony',
      'Zachowane treści i adresy podstron',
      'Wersja na telefon i tablet',
      'Przyspieszenie ładowania',
      'Nowe formularze i przyciski kontaktu',
      'Przekierowania starych adresów',
      'Statystyki odwiedzin',
    ],
    steps: [
      { title: 'Przegląd', desc: 'Co zostaje, co się zmienia' },
      { title: 'Projekt', desc: 'Nowy wygląd do akceptacji' },
      { title: 'Wdrożenie', desc: 'Podmiana bez przerwy w działaniu' },
    ],
  },
];

export const carePlans = [
  {
    id: 'opieka',
    name: 'Opieka',
    price: '249',
    fixed: true,
    unit: 'zł / mies.',
    desc: 'Strona jest aktualna, ma kopie zapasowe i ktoś reaguje, gdy przestanie działać.',
    meta: [
      ['Start', 'w 3 dni robocze'],
      ['Umowa', 'od 3 miesięcy'],
    ],
    features: [
      'Aktualizacje systemu strony i wtyczek co miesiąc',
      'Kopia zapasowa co tydzień',
      'Monitoring działania strony',
      'Pilnowanie certyfikatu SSL i domeny',
      '30 minut zmian w treści miesięcznie',
      'Reakcja na awarię w 1 dzień roboczy',
    ],
    steps: [
      { title: 'Przegląd', desc: 'Stan strony na start' },
      { title: 'Zabezpieczenie', desc: 'Kopie i monitoring' },
      { title: 'Co miesiąc', desc: 'Aktualizacje i zmiany' },
    ],
  },
  {
    id: 'opieka-plus',
    name: 'Opieka Plus',
    price: '390',
    fixed: true,
    highlight: true,
    unit: 'zł / mies.',
    desc: 'Dla firm, które często zmieniają ofertę, ceny albo zdjęcia.',
    meta: [
      ['Start', 'w 3 dni robocze'],
      ['Umowa', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Opieka',
      '2 godziny zmian w treści miesięcznie',
      'Kopia zapasowa codziennie',
      'Raport miesięczny: odwiedziny i zapytania',
      'Test szybkości co kwartał z poprawkami',
      'Reakcja na awarię tego samego dnia roboczego',
    ],
    steps: [
      { title: 'Przegląd', desc: 'Stan strony na start' },
      { title: 'Zabezpieczenie', desc: 'Kopie i monitoring' },
      { title: 'Co miesiąc', desc: 'Zmiany, raport, aktualizacje' },
    ],
  },
  {
    id: 'pakiet-godzin',
    name: 'Pakiet 5 godzin',
    price: '690',
    fixed: true,
    range: 'jednorazowo, bez abonamentu',
    desc: 'Dla firm, które nie chcą abonamentu, a mają listę zmian do zrobienia.',
    meta: [
      ['Ważność', '6 miesięcy'],
      ['Rozliczenie', 'co 15 minut'],
    ],
    features: [
      '5 godzin prac na stronie',
      'Zmiany w treści, zdjęciach i układzie',
      'Drobne naprawy i poprawki',
      'Podsumowanie wykonanych prac',
    ],
    steps: [
      { title: 'Lista zmian', desc: 'Wysyłasz, co trzeba zrobić' },
      { title: 'Realizacja', desc: 'Zmiany na stronie' },
      { title: 'Rozliczenie', desc: 'Ile czasu zostało' },
    ],
  },
];

// Monthly care for a company's Facebook and Instagram. Added 1.12.2026.
// Priced a little under the published market ranges (napoleoncat.com: 500–1000 / 1000–1600 / 1700–2000+ zł
// a month for 4–6, 8–10 and 10+ posts) and still above 120 zł for an hour of work at about 35 minutes a post.
export const socialPlans = [
  {
    id: 'social-start',
    name: 'Social Start',
    price: '490',
    fixed: true,
    unit: 'zł / mies.',
    desc: 'Dla firm, które chcą, żeby profil nie stał pusty i wyglądał porządnie.',
    meta: [
      ['Start', 'w 5 dni roboczych'],
      ['Umowa', 'od 3 miesięcy'],
    ],
    features: [
      '4 posty miesięcznie, jeden w tygodniu',
      'Facebook i Instagram: ten sam post na obu profilach',
      'Grafika i tekst do każdego posta',
      'Plan postów na cały miesiąc do akceptacji',
      'Publikacja w ustalone dni',
      'Uporządkowanie profili na start: zdjęcia, opis, dane kontaktowe',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Firma, klienci, styl' },
      { title: 'Plan miesiąca', desc: 'Posty do akceptacji' },
      { title: 'Publikacja', desc: 'Jeden post w tygodniu' },
    ],
  },
  {
    id: 'social-standard',
    name: 'Social Standard',
    price: '1 090',
    fixed: true,
    highlight: true,
    unit: 'zł / mies.',
    desc: 'Dla firm, które chcą regularnie pokazywać swoją pracę i odpowiadać klientom.',
    meta: [
      ['Start', 'w 5 dni roboczych'],
      ['Umowa', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Social Start',
      '8 postów miesięcznie, dwa w tygodniu',
      '2 rolki (krótkie filmy) miesięcznie, zmontowane z Twoich nagrań',
      'Odpowiedzi na komentarze i wiadomości w dni robocze',
      'Raport miesięczny: zasięg, reakcje i wiadomości',
      'Osobne wersje posta na Facebooka i Instagram',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Firma, klienci, styl' },
      { title: 'Plan miesiąca', desc: 'Posty i rolki do akceptacji' },
      { title: 'Co miesiąc', desc: 'Publikacje, odpowiedzi, raport' },
    ],
  },
  {
    id: 'social-pro',
    name: 'Social Pro',
    price: '1 690',
    fixed: true,
    unit: 'zł / mies.',
    desc: 'Dla firm, do których większość zapytań przychodzi z Facebooka i Instagrama.',
    meta: [
      ['Start', 'w 5 dni roboczych'],
      ['Umowa', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Social Standard',
      '12 postów miesięcznie, trzy w tygodniu',
      '4 rolki (krótkie filmy) miesięcznie, zmontowane z Twoich nagrań',
      'Odpowiedzi na komentarze i wiadomości tego samego dnia roboczego',
      'Rozmowa raz w miesiącu: wyniki i plan na kolejny miesiąc',
      'Grafiki na okładkę profilu przy zmianie oferty lub sezonu',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Firma, klienci, styl' },
      { title: 'Plan miesiąca', desc: 'Posty i rolki do akceptacji' },
      { title: 'Co miesiąc', desc: 'Publikacje, odpowiedzi, rozmowa' },
    ],
  },
];

// Shown in its own section on the home page and on /cennik, not in the home page switcher.
export const socialSet = {
  id: 'social-media',
  tab: 'Social media',
  title: 'Opieka nad social mediami',
  description:
    'Prowadzimy Facebooka i Instagram Twojej firmy za stałą miesięczną kwotę. Ty akceptujesz plan postów, my robimy grafiki, piszemy teksty i publikujemy.',
  plans: socialPlans,
  terms: [
    'Ceny netto, doliczamy 23% VAT',
    'Umowa od 3 miesięcy, potem miesięczne wypowiedzenie',
    'Każdy post akceptujesz przed publikacją',
    'Zdjęcia i nagrania dostarczasz Ty, budżet na płatne reklamy jest osobno',
  ],
};

// Main offer from 11.12.2026: a new site together with monthly care (Michał approved "strona + opieka" from 249 zł).
// Each bundle is the site plan's one-off price plus the care plan's monthly price, nothing hidden.
export const bundlePlans = [
  {
    id: 'wizytowka-z-opieka',
    name: 'Wizytówka + opieka',
    price: '1 900',
    fixed: true,
    unit: 'zł + opieka od 249 zł / mies.',
    range: 'strona jednorazowo, opieka co miesiąc',
    desc: 'Prosta strona z ofertą i kontaktem, a potem ktoś, kto pilnuje, żeby działała.',
    meta: [
      ['Termin', '7–10 dni roboczych'],
      ['Opieka', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Wizytówka',
      'Aktualizacje i kopia zapasowa co tydzień',
      'Monitoring działania strony',
      '30 minut zmian w treści miesięcznie',
      'Reakcja na awarię w 1 dzień roboczy',
      'Pilnowanie certyfikatu SSL i domeny',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Zakres, cena i termin na piśmie' },
      { title: 'Budowa', desc: 'Strona na adresie testowym' },
      { title: 'Opieka', desc: 'Co miesiąc, bez Twojej głowy' },
    ],
  },
  {
    id: 'strona-firmowa-z-opieka',
    name: 'Strona firmowa + opieka',
    price: '3 490',
    fixed: true,
    highlight: true,
    unit: 'zł + opieka od 249 zł / mies.',
    range: 'strona jednorazowo, opieka co miesiąc',
    desc: 'Strona z podstronami usług pod Google i stała opieka po starcie.',
    meta: [
      ['Termin', '2–3 tygodnie'],
      ['Opieka', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Strona firmowa',
      'Aktualizacje i kopia zapasowa co tydzień',
      'Monitoring działania strony',
      '30 minut zmian w treści miesięcznie',
      'Reakcja na awarię w 1 dzień roboczy',
      'Pilnowanie certyfikatu SSL i domeny',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Zakres, cena i termin na piśmie' },
      { title: 'Budowa', desc: 'Projekt, strona i poprawki' },
      { title: 'Opieka', desc: 'Co miesiąc, bez Twojej głowy' },
    ],
  },
  {
    id: 'strona-rozbudowana-z-opieka',
    name: 'Rozbudowana + Opieka Plus',
    price: '6 900',
    unit: 'zł + opieka od 390 zł / mies.',
    range: 'zależnie od liczby podstron i integracji',
    desc: 'Dla firm z szeroką ofertą, które często zmieniają ceny, zdjęcia i aktualności.',
    meta: [
      ['Termin', '4–6 tygodni'],
      ['Opieka', 'od 3 miesięcy'],
    ],
    features: [
      'Wszystko z pakietu Strona rozbudowana',
      '2 godziny zmian w treści miesięcznie',
      'Kopia zapasowa codziennie',
      'Raport miesięczny: odwiedziny i zapytania',
      'Test szybkości co kwartał z poprawkami',
      'Reakcja na awarię tego samego dnia roboczego',
    ],
    steps: [
      { title: 'Rozmowa', desc: 'Zakres, cena i termin na piśmie' },
      { title: 'Budowa', desc: 'Projekt, strona i poprawki' },
      { title: 'Opieka Plus', desc: 'Zmiany, raport, aktualizacje' },
    ],
  },
];

export const bundleSet = {
  id: 'strona-z-opieka',
  tab: 'Strona + opieka',
  title: 'Strona + opieka: najprostszy sposób na stronę, która działa',
  description: 'Budujemy stronę, a po starcie dbamy o nią co miesiąc: aktualizacje, kopie zapasowe, monitoring i zmiany w treści. Jedna osoba do kontaktu od wyceny przez lata.',
  plans: bundlePlans,
  terms: [
    'Ceny netto, doliczamy 23% VAT',
    'Opieka od 3 miesięcy, potem miesięczne wypowiedzenie',
    'Strona należy do Ciebie, także gdy zrezygnujesz z opieki',
    '12 miesięcy gwarancji na działanie strony',
  ],
  more: { href: '/opieka-nad-strona', label: 'Co obejmuje opieka' },
};

export const planSets = [
  {
    id: 'strony',
    tab: 'Nowa strona',
    title: 'Pakiety stron internetowych',
    description: 'Przy każdym pakiecie podajemy cenę „od”. Dokładną kwotę za Twój zakres dostajesz w wycenie indywidualnej w ciągu 24 godzin.',
    plans: sitePlans,
    terms: [
      'Ceny netto, doliczamy 23% VAT',
      'Płatność 50% na start i 50% po odbiorze',
      'Umowa i faktura VAT',
      '12 miesięcy gwarancji na działanie strony',
    ],
    more: { href: '/strony-internetowe', label: 'Co wchodzi w skład strony' },
  },
  {
    id: 'naprawa',
    tab: 'Naprawa',
    title: 'Naprawa i odświeżenie strony',
    description: 'Diagnoza jest bezpłatna. Cenę naprawy znasz, zanim cokolwiek zmienimy na stronie.',
    plans: repairPlans,
    terms: [
      'Ceny netto, doliczamy 23% VAT',
      'Diagnoza bezpłatna i bez zobowiązań',
      'Szybka poprawka płatna po wykonaniu',
      '30 dni gwarancji na wykonaną naprawę',
    ],
    more: { href: '/naprawa-stron-internetowych', label: 'Jak wygląda naprawa' },
  },
  {
    id: 'opieka',
    tab: 'Opieka',
    title: 'Opieka nad stroną',
    description: 'Stała miesięczna kwota za aktualizacje, kopie zapasowe i zmiany w treści. Dla stron zrobionych u nas i gdzie indziej.',
    plans: carePlans,
    terms: [
      'Ceny netto, doliczamy 23% VAT',
      'Abonament od 3 miesięcy, potem miesięczne wypowiedzenie',
      'Hosting i domenę opłacasz u dostawcy',
      'Niewykorzystany czas nie przechodzi na kolejny miesiąc',
    ],
    more: { href: '/opieka-nad-strona', label: 'Co obejmuje opieka' },
  },
];

export const allPlans = [...sitePlans, ...repairPlans, ...refreshPlans, ...carePlans, ...socialPlans, ...bundlePlans];

// Single jobs that do not need a package.
export const singleJobs = [
  {
    category: 'Pojedyncze naprawy',
    items: [
      { name: 'Usunięcie wirusa i zabezpieczenie strony', price: 'od 990 zł', desc: 'Czyszczenie plików i bazy, zmiana haseł, zabezpieczenia.' },
      { name: 'Przyspieszenie strony', price: '490 zł', desc: 'Obrazy, skrypty, pamięć podręczna, pomiar przed i po.' },
      { name: 'Dostosowanie strony do telefonów', price: 'od 490 zł', desc: 'Układ, czcionki i przyciski na małym ekranie.' },
      { name: 'Przeniesienie strony na inny hosting', price: '390 zł', desc: 'Pliki, baza, domena i poczta bez przerwy w działaniu.' },
      { name: 'Certyfikat SSL i komunikat „Niezabezpieczona”', price: '199 zł', desc: 'Instalacja certyfikatu i poprawa adresów na stronie.' },
      { name: 'Odświeżenie wyglądu strony', price: 'od 2 400 zł', desc: 'Nowy projekt na tych samych treściach i adresach podstron.' },
      { name: 'Godzina prac na stronie', price: '150 zł', desc: 'Zmiany i poprawki rozliczane co 15 minut.' },
    ],
  },
  {
    category: 'Dodatki do strony',
    items: [
      { name: 'Dodatkowa podstrona', price: '250 zł', desc: 'Kolejna usługa, lokalizacja lub wpis.' },
      { name: 'Teksty na stronę', price: 'od 600 zł', desc: 'Napisanie treści od zera na podstawie rozmowy.' },
      { name: 'Logo dla firmy', price: 'od 990 zł', desc: 'Znak, kolory i pliki do druku oraz internetu.' },
      { name: 'Wersja językowa strony', price: 'od 600 zł', desc: 'Druga wersja strony z przełącznikiem języka.' },
      { name: 'Konfiguracja wizytówki Google', price: '390 zł', desc: 'Kategorie, usługi, zdjęcia, obszar działania.' },
      { name: 'Firmowa poczta w domenie', price: '190 zł', desc: 'Skrzynki typu biuro@twojafirma.pl.' },
    ],
  },
];

export const homeProcess = [
  {
    title: 'Rozmowa i wycena',
    desc: 'Dzwonisz albo zostawiasz kontakt. Rozmawiamy przez telefon albo online, a w świętokrzyskim także na żywo. W ciągu jednego dnia roboczego dostajesz cenę i termin na piśmie.',
  },
  {
    title: 'Projekt',
    desc: 'Układamy strukturę strony i pokazujemy projekt pierwszego ekranu. Akceptujesz kierunek, zanim powstanie reszta.',
  },
  {
    title: 'Budowa i poprawki',
    desc: 'Budujemy stronę na adresie testowym. Oglądasz ją na telefonie i komputerze, a poprawki zgłaszasz w ramach rund z pakietu.',
  },
  {
    title: 'Start i opieka',
    desc: 'Podpinamy domenę, certyfikat SSL i statystyki. Po starcie możesz zostać w opiece albo prowadzić stronę samodzielnie.',
  },
];

// Post-Christmas promotion on /strona-za-999: the "Wizytówka" scope plus domain and hosting for a year.
// Terms confirmed by Michał on 27.12.2026. The page closes itself after endsAt.
export const promoSite = {
  price: '999',
  gross: '1 228,77',
  endsLabel: '31 stycznia 2027',
  endsAt: '2027-02-01T00:00:00+01:00',
  features: [
    'Strona na jednej podstronie, do 6 sekcji',
    'Projekt dopasowany do Twojej branży',
    'Wersja na telefon i tablet',
    'Formularz kontaktowy i przycisk „Zadzwoń”',
    'Mapa dojazdu i godziny otwarcia',
    'Domena .pl na pierwszy rok, zarejestrowana na Ciebie',
    'Hosting i certyfikat SSL na pierwszy rok',
    'Podstawowe ustawienia pod Google i statystyki odwiedzin',
  ],
  facts: [
    ['Termin', '7–10 dni roboczych od otrzymania materiałów'],
    ['Poprawki', '2 rundy w cenie'],
    ['Gwarancja', '12 miesięcy na działanie strony'],
    ['Płatność', '50% na start, 50% po odbiorze'],
    ['Po roku', 'opłacasz odnowienie domeny i hosting, zwykle 200–400 zł rocznie'],
  ],
};
