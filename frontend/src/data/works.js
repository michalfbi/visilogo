/*
 * Finished websites shown on /realizacje and in the home page strip.
 * Every sentence here describes something a visitor can see on the live site.
 * No results, no client quotes and no numbers that we cannot point to on the page itself.
 * Screenshots were taken on 30.11.2026 (1440 px wide desktop, 375 px wide phone).
 * After a bigger change on a client's site, retake them: see src/assets/realizacje/.
 */
import autotestDesktop from '../assets/realizacje/autotest-desktop.webp';
import autotestThumb from '../assets/realizacje/autotest-thumb.webp';
import autotestPhone from '../assets/realizacje/autotest-phone.webp';
import autotestZakres from '../assets/realizacje/autotest-zakres.webp';
import autotestKroki from '../assets/realizacje/autotest-kroki.webp';
import odzewDesktop from '../assets/realizacje/odzew-desktop.webp';
import odzewThumb from '../assets/realizacje/odzew-thumb.webp';
import odzewPhone from '../assets/realizacje/odzew-phone.webp';
import odzewKalkulator from '../assets/realizacje/odzew-kalkulator.webp';
import odzewCennik from '../assets/realizacje/odzew-cennik.webp';
import cleanrideDesktop from '../assets/realizacje/cleanride-desktop.webp';
import cleanrideThumb from '../assets/realizacje/cleanride-thumb.webp';
import cleanridePhone from '../assets/realizacje/cleanride-phone.webp';
import cleanrideGaleria from '../assets/realizacje/cleanride-galeria.webp';
import cleanrideUslugi from '../assets/realizacje/cleanride-uslugi.webp';

export const WORKS_AS_OF = '30.11.2026';

// Sizes of the files above, so the browser reserves the space before the image arrives.
const DESKTOP = { width: 1374, height: 800 };
const THUMB = { width: 760, height: 443 };
const PHONE = { width: 480, height: 922 };

export const works = [
  {
    id: 'autotest',
    name: 'Autotest',
    domain: 'autotest-ap.com',
    url: 'https://autotest-ap.com/',
    tag: 'Motoryzacja, cała Polska',
    summary: 'Niezależne sprawdzanie używanych aut przed zakupem: analiza ogłoszenia, raport VIN, inspekcja na miejscu i pomoc w negocjacjach.',
    facts: [
      ['Branża', 'Motoryzacja'],
      ['Zasięg', 'Cała Polska'],
      ['Rodzaj strony', 'Serwis z podstronami usług, cennikiem i kontaktem'],
    ],
    desktop: { src: autotestDesktop, ...DESKTOP, alt: 'Strona Autotest na komputerze: nagłówek „Kupuj bez ryzyka”, formularz na link do ogłoszenia i opinie z Google' },
    thumb: { src: autotestThumb, ...THUMB },
    phone: { src: autotestPhone, ...PHONE, alt: 'Strona Autotest na telefonie: nagłówek i formularz na pierwszym ekranie' },
    points: [
      {
        title: 'Formularz na pierwszym ekranie',
        text: 'Klient wkleja link do ogłoszenia i zostawia numer telefonu. Dwa pola zamiast długiego formularza kontaktowego, od razu pod nagłówkiem.',
      },
      {
        title: 'Opinie z Google obok nagłówka',
        text: 'Ocena i treść prawdziwych opinii są widoczne bez przewijania. Kto wchodzi pierwszy raz, od razu widzi, że ktoś już z tej usługi skorzystał.',
      },
      {
        title: 'Zakres pracy bez ogólników',
        text: 'Sześć punktów inspekcji i cztery kroki współpracy. Da się to przeczytać w kilkanaście sekund i wiadomo, za co się płaci.',
      },
    ],
    details: [
      { src: autotestZakres, width: 1100, height: 600, alt: 'Sekcja „Co dokładnie sprawdzamy w Twoim aucie” z sześcioma punktami inspekcji', caption: 'Zakres inspekcji w sześciu punktach' },
      { src: autotestKroki, width: 1100, height: 600, alt: 'Sekcja „4 kroki dzielą Cię od pewnego zakupu” z ponumerowanymi etapami', caption: 'Cztery kroki od ogłoszenia do raportu' },
    ],
  },
  {
    id: 'odzew',
    name: 'Odzew',
    domain: 'odzew.tech',
    url: 'https://odzew.tech/',
    tag: 'Usługi dla firm, Kielce',
    own: true,
    summary: 'Wirtualny asystent telefoniczny dla firm, które sprzedają na wycenę: okna, kuchnie na wymiar, klimatyzacja, łazienki. To nasz własny projekt: od tekstów i wyglądu po kalkulator i cennik.',
    facts: [
      ['Branża', 'Usługi dla firm'],
      ['Zasięg', 'Kielce i świętokrzyskie'],
      ['Rodzaj strony', 'Strona sprzedażowa z kalkulatorem i cennikiem'],
    ],
    desktop: { src: odzewDesktop, ...DESKTOP, alt: 'Strona Odzew na komputerze: żółty pierwszy ekran z nagłówkiem i przykładem rozmowy telefonicznej' },
    thumb: { src: odzewThumb, ...THUMB },
    phone: { src: odzewPhone, ...PHONE, alt: 'Strona Odzew na telefonie: nagłówek i dwa przyciski na pierwszym ekranie' },
    points: [
      {
        title: 'Przykład zamiast opisu',
        text: 'Pierwszy ekran pokazuje minuta po minucie, co dzieje się z telefonem od klienta w sobotę wieczorem: rozmowa, SMS i gotowe zgłoszenie.',
      },
      {
        title: 'Kalkulator strat',
        text: 'Pięć suwaków i wynik, który przelicza się na żywo. Właściciel firmy wstawia własne liczby i sam widzi, ile kosztują go nieodebrane telefony.',
      },
      {
        title: 'Ceny i gwarancja na jednej planszy',
        text: 'Trzy pakiety z cenami, kosztem wdrożenia i warunkami. Nie trzeba pisać ani dzwonić, żeby dowiedzieć się, ile to kosztuje.',
      },
    ],
    details: [
      { src: odzewKalkulator, width: 1100, height: 600, alt: 'Kalkulator strat na stronie Odzew: pięć suwaków i szacowana strata w roku', caption: 'Kalkulator, który liczy na żywo w przeglądarce' },
      { src: odzewCennik, width: 1100, height: 600, alt: 'Cennik na stronie Odzew: trzy pakiety, środkowy oznaczony jako polecany', caption: 'Trzy pakiety z cenami i polecanym wariantem' },
    ],
  },
  {
    id: 'cleanride',
    name: 'CleanRide',
    domain: 'cleanride-oswiecim.pl',
    url: 'https://cleanride-oswiecim.pl/',
    tag: 'Usługi lokalne, Oświęcim',
    summary: 'Autokosmetyka i pranie tapicerki z dojazdem do klienta. Firma działa w Oświęcimiu, Zaborzu i okolicach.',
    facts: [
      ['Branża', 'Autokosmetyka i pranie tapicerki'],
      ['Zasięg', 'Oświęcim, Zaborze i okolice'],
      ['Rodzaj strony', 'Strona firmowa z podstronami usług, galerią i formularzem'],
    ],
    desktop: { src: cleanrideDesktop, ...DESKTOP, alt: 'Strona CleanRide na komputerze: ciemny pierwszy ekran z przyciskiem „Zadzwoń teraz” i opinią z Google' },
    thumb: { src: cleanrideThumb, ...THUMB },
    phone: { src: cleanridePhone, ...PHONE, alt: 'Strona CleanRide na telefonie: nagłówek, przycisk „Zadzwoń teraz” i ocena z Google' },
    points: [
      {
        title: 'Telefon zawsze pod ręką',
        text: 'Numer jest w nagłówku, a przycisk „Zadzwoń teraz” na pierwszym ekranie. Firma, która dojeżdża do klienta, żyje z telefonów, więc do rozmowy prowadzi jedno kliknięcie.',
      },
      {
        title: 'Osiem usług, każda z własną podstroną',
        text: 'Pranie tapicerki, ozonowanie czy czyszczenie skóry mają osobne adresy. Dzięki temu Google może pokazać konkretną usługę osobie, która właśnie jej szuka.',
      },
      {
        title: 'Dowody zamiast obietnic',
        text: 'Galeria zdjęć z wykonanych zleceń, opinie z Google i sześć certyfikatów, które można otworzyć jako PDF.',
      },
    ],
    details: [
      { src: cleanrideUslugi, width: 1100, height: 600, alt: 'Siatka ośmiu usług na stronie CleanRide, każda z linkiem do szczegółów', caption: 'Osiem usług z linkami do podstron' },
      { src: cleanrideGaleria, width: 1100, height: 600, alt: 'Galeria sześciu zdjęć samochodów po czyszczeniu na stronie CleanRide', caption: 'Galeria efektów pracy' },
    ],
  },
];
