import { guides } from './guides';

// Articles shown on /blog, newest first. The text format is described in components/ArticleBody.jsx.
// Every title answers a phrase people type into Google (checked in Keyword Planner and search suggestions, 28.12.2026).
// Fields are the same as in guides.js.
export const fallbackBlogPosts = [
  {
    _id: 'ile-kosztuje-strona-internetowa',
    slug: 'ile-kosztuje-strona-internetowa',
    title: 'Ile kosztuje strona internetowa dla firmy w 2026 roku',
    seoTitle: 'Ile kosztuje strona internetowa dla firmy? 2026 | VisiLogo',
    excerpt:
      'U nas strona wizytówka kosztuje od 1 900 zł netto, strona firmowa z podstronami od 3 490 zł, a rozbudowana od 6 900 zł. Zobacz, co jest w tych kwotach, co płaci się osobno i jak porównać oferty.',
    category: 'Ceny',
    date: '2026-12-28',
    related: ['ile-kosztuje-utrzymanie-strony-internetowej', 'modernizacja-strony-internetowej'],
    form: {
      title: 'Bezpłatna wycena strony',
      text: 'Napisz, czym zajmuje się firma i co strona ma robić. Odpowiemy z konkretną kwotą i zakresem, bez zobowiązań.',
      need: 'Nowa strona: wycena',
      labels: {
        website: 'Obecna strona, jeśli jest',
        message: 'Jaka strona jest potrzebna?',
        messageHint: 'np. Biuro rachunkowe, 4 usługi, formularz i mapa. Start w lutym.',
        send: 'Poproś o wycenę',
        done: 'Przygotujemy wycenę i odpowiemy w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, zadzwoń od razu.',
      },
    },
    content: `Na to pytanie często słyszy się „to zależy”. Zależy, ale da się podać kwoty. Poniżej są ceny z naszego [cennika](/cennik), bo tylko za nie możemy ręczyć, i lista rzeczy, które je zmieniają. Z tą listą porównasz też oferty innych wykonawców.

## Cena według rodzaju strony

- **Strona wizytówka, od 1 900 zł netto.** Jedna strona z opisem usług, zdjęciami, mapą i formularzem. Wystarcza, gdy masz jedną główną usługę albo klienci trafiają do Ciebie z polecenia.
- **Strona firmowa, od 3 490 zł netto.** Do 6 podstron, w tym osobna podstrona dla każdej usługi. To dobry wybór, gdy klienci mają znaleźć Cię w Google po nazwie usługi i miejscowości.
- **Strona rozbudowana, od 6 900 zł netto.** Wiele podstron, rezerwacje, integracje z innymi systemami. Tu cena najmocniej zależy od zakresu.

Pełny zakres każdej z nich opisujemy na stronie [strony internetowe](/strony-internetowe).

## Co podnosi cenę

- **Liczba podstron.** U nas każda kolejna w stronie firmowej to od 250 zł netto.
- **Teksty.** Napisanie treści od zera kosztuje u nas od 600 zł netto. Jeśli masz gotowe opisy usług, tę pozycję możesz pominąć.
- **Druga wersja językowa.** Od 600 zł netto.
- **Logo.** Od 990 zł netto, jeśli firma jeszcze go nie ma.
- **Funkcje.** Rezerwacje, płatności, logowanie dla klientów. Każda to osobna praca i osobne testy.

## Co płacisz co roku

Domena i hosting to koszt stały, niezależny od wykonawcy strony. Do tego dochodzi opieka, jeśli nie chcesz sam pilnować aktualizacji i kopii zapasowych. Konkretne stawki firm hostingowych i trzy przykładowe budżety są w osobnym poradniku: [ile kosztuje utrzymanie strony](/blog/ile-kosztuje-utrzymanie-strony-internetowej).

## Skąd różnice między ofertami

Dwie oferty na „stronę dla firmy” mogą dotyczyć zupełnie innej pracy. Najtańsza to zwykle gotowy szablon z Twoim logo i Twoimi tekstami. Droższa obejmuje ułożenie treści pod klienta, projekt, osobno dopracowaną wersję na telefon i ustawienia pod Google. Obie mogą być uczciwe. Kłopot zaczyna się wtedy, gdy porównujesz same kwoty.

## Jak porównać oferty: 6 pytań

1. Czy cena jest stała, a jeśli „od”, to co dokładnie ją podniesie?
2. Kto pisze teksty i kto dostarcza zdjęcia?
3. Ile rund poprawek jest w cenie?
4. Czy domena i hosting będą zapisane na moją firmę?
5. Czy po zapłacie dostanę pełny dostęp do strony?
6. Ile kosztuje opieka po starcie i czy mogę z niej zrezygnować?

Czwarte pytanie jest najważniejsze. Jeśli domena jest zapisana na wykonawcę, przy rozstaniu możesz stracić adres strony i pocztę. Jak to sprawdzić, opisujemy w poradniku o [odzyskiwaniu strony i domeny](/blog/nie-mam-dostepu-do-strony-internetowej).

## Kiedy nie potrzebujesz nowej strony

Jeśli treści są aktualne, a zawodzi tylko wygląd albo szybkość, taniej może wyjść [modernizacja](/blog/modernizacja-strony-internetowej) niż budowa od zera.

## Co przygotować do wyceny

Wystarczą cztery rzeczy: czym zajmuje się firma, lista usług, adresy dwóch stron, które Ci się podobają, i termin. Na tej podstawie da się podać konkretną kwotę, a nie widełki.`,
  },
  {
    _id: 'modernizacja-strony-internetowej',
    slug: 'modernizacja-strony-internetowej',
    title: 'Modernizacja strony internetowej: cena, zakres i kiedy się opłaca',
    seoTitle: 'Modernizacja strony internetowej: cena i zakres | VisiLogo',
    excerpt:
      'Modernizacja to nowy wygląd na tych samych treściach i adresach. U nas kosztuje od 2 400 zł netto. Sprawdź, kiedy wystarczy, kiedy lepsza jest zwykła naprawa, a kiedy nowa strona.',
    category: 'Ceny',
    date: '2026-12-28',
    related: ['ile-kosztuje-strona-internetowa', 'strona-wolno-sie-laduje'],
    form: {
      title: 'Sprawdzimy, czy Twoją stronę warto modernizować',
      text: 'Podaj adres. Powiemy bezpłatnie, czy wystarczy naprawa, modernizacja czy potrzebna jest nowa strona, i podamy cenę.',
      need: 'Modernizacja strony',
      labels: {
        message: 'Co chcesz zmienić?',
        messageHint: 'np. Strona ma kilka lat, źle wygląda na telefonie, treści są aktualne.',
      },
    },
    content: `Strona działa, ale wygląda na starszą niż firma. Na telefonie trzeba powiększać tekst, a formularz ginie na dole. Nie musisz od razu budować wszystkiego od nowa. Są trzy wyjścia i da się policzyć, które ma sens.

## Trzy wyjścia i ich ceny

- **Naprawa, od 199 zł netto.** Strona wygląda dobrze, zawodzi jedna lub kilka rzeczy: formularz, certyfikat, szybkość, pojedynczy błąd. Zakresy opisujemy na stronie [naprawa stron](/naprawa-stron-internetowych).
- **Modernizacja, od 2 400 zł netto.** Teksty i adresy podstron są w porządku, a wygląd i wersja na telefon już nie. Cena zależy głównie od liczby podstron.
- **Nowa strona, od 1 900 zł netto za wizytówkę i od 3 490 zł netto za stronę z podstronami.** Zmieniła się oferta albo stary system nie pozwala na zmiany.

Mała strona z jedną podstroną bywa więc tańsza w wersji nowej niż w modernizacji. Modernizacja opłaca się najbardziej tam, gdzie jest dużo dobrych treści, których nie trzeba pisać jeszcze raz.

## Co obejmuje modernizacja

- nowy projekt graficzny,
- wersję na telefon i tablet,
- przyspieszenie ładowania,
- nowe formularze i przyciski kontaktu,
- zachowane treści i adresy podstron, a gdy adres musi się zmienić, przekierowanie,
- statystyki odwiedzin.

U nas trwa to zwykle 2–3 tygodnie, a stara strona działa do dnia podmiany.

## Cztery pytania, które rozstrzygają sprawę

1. **Czy oferta na stronie jest aktualna?** Jeśli większość tekstów trzeba napisać od nowa, zapytaj też o cenę nowej strony.
2. **Czy strona ma podstrony, które przynoszą wejścia z Google?** Jeśli tak, ich adresy i treść trzeba zachować. Sprawdzisz to w Search Console, w raporcie „Skuteczność”.
3. **Czy system strony jest nadal rozwijany?** Porzuconego kreatora albo starej wtyczki nowy wygląd nie naprawi.
4. **Czy naprawa kosztowałaby więcej niż połowę ceny nowej strony?** To prosta zasada, której używamy: powyżej połowy zwykle lepiej budować od nowa.

## Najdroższy błąd przy modernizacji

Zmiana adresów podstron bez przekierowań. Google i klienci trafiają wtedy na błąd 404, a strona traci miejsca, na które pracowała latami. Zanim zlecisz prace, poproś o listę starych adresów i informację, dokąd każdy będzie prowadził. Po starcie sprawdź kilka z nich ręcznie.

Drugi częsty błąd to praca bez kopii zapasowej. Zapytaj, kto ją robi i gdzie leży.

## O co zapytać wykonawcę

- Czy cena obejmuje przeniesienie wszystkich podstron, czy tylko głównej?
- Ile rund poprawek jest w cenie?
- Czy zobaczę projekt, zanim cokolwiek zmieni się na stronie?
- Kto odpowiada za przekierowania?
- Czy po zakończeniu sam zmienię tekst i zdjęcie?`,
  },
  {
    _id: 'strona-internetowa-nie-dziala',
    slug: 'strona-internetowa-nie-dziala',
    title: 'Strona internetowa nie działa? Co zrobić, gdy to strona Twojej firmy',
    seoTitle: 'Strona internetowa nie działa: co zrobić | VisiLogo',
    excerpt:
      'Najpierw sprawdź, czy strona nie działa u wszystkich, potem przeczytaj komunikat. Błąd 500, 503, 404 i brak adresu oznaczają cztery różne przyczyny i cztery różne telefony.',
    category: 'Awarie',
    date: '2026-12-28',
    related: ['wordpress-wystapil-blad-krytyczny', 'strona-niezabezpieczona-co-zrobic', 'nie-mam-dostepu-do-strony-internetowej'],
    form: {
      title: 'Strona nie działa teraz?',
      text: 'Podaj adres i przepisz komunikat. Sprawdzimy bezpłatnie, co ją zatrzymało, i podamy cenę przed naprawą. Naprawy zaczynają się od 199 zł netto.',
      need: 'Naprawa strony: strona nie działa',
    },
    content: `Ten poradnik jest dla właściciela strony. Jeśli nie otwiera Ci się cudza strona, na przykład sklep albo bank, możesz tylko poczekać albo spróbować z innej sieci.

## Krok 1. Sprawdź, czy nie działa u wszystkich

Otwórz stronę na telefonie z wyłączonym Wi-Fi. Jeśli tam działa, problem jest w Twoim komputerze albo sieci: wyczyść pamięć przeglądarki i uruchom ponownie router. Jeśli nie działa też na telefonie, awaria najpewniej dotyczy samej strony.

## Krok 2. Przeczytaj komunikat

- **Nie można znaleźć adresu, DNS_PROBE, NXDOMAIN.** Kłopot z domeną. Sprawdź najpierw, czy nie wygasła: dla adresów .pl na [dns.pl/whois](https://www.dns.pl/whois) widać datę końca opłaconego okresu.
- **Błąd 500.** Serwer działa, ale strona się na nim wywróciła. Zwykle po aktualizacji, zmianie w plikach albo zmianie wersji PHP.
- **Błąd 502, 503 albo 504.** Serwer jest przeciążony, trwa przerwa techniczna albo coś działa zbyt długo. Zajrzyj na stronę ze statusem usług hostingu.
- **Błąd 404 na wszystkich podstronach, a główna działa.** Najczęściej zepsute ustawienie adresów. W WordPressie wejdź w Ustawienia, potem Bezpośrednie odnośniki i kliknij „Zapisz zmiany”, niczego nie zmieniając.
- **Połączenie nie jest prywatne.** Wygasł certyfikat. Kroki są w poradniku o [stronie niezabezpieczonej](/blog/strona-niezabezpieczona-co-zrobic).
- **W witrynie wystąpił błąd krytyczny.** To WordPress. Zobacz [co zrobić po kolei](/blog/wordpress-wystapil-blad-krytyczny).
- **Konto zawieszone, account suspended albo strona hostingu zamiast Twojej.** Zwykle nieopłacona faktura, przekroczony limit albo wykryty wirus. Powód poda hosting.
- **Obca treść, reklamy, przekierowanie gdzie indziej.** Potraktuj to jak włamanie: nie loguj się z tego komputera do banku, zmień hasła i zachowaj kopię plików do sprawdzenia.

## Krok 3. Ustal, do kogo dzwonić

1. **Domena wygasła:** firma, w której ją kupiono. To pilne, bo po terminie na odnowienie adres może zarejestrować ktoś inny.
2. **Hosting nie odpowiada albo konto zawieszone:** pomoc techniczna hostingu. Zapytaj też, czy mają kopię strony i z jakiego dnia.
3. **Hosting działa, a strona nie:** osoba, która opiekuje się stroną. Hosting zwykle nie naprawia samej strony.

Nie wiesz, u kogo masz domenę i serwer, albo wykonawca nie odbiera? Zacznij od poradnika o [odzyskiwaniu dostępu](/blog/nie-mam-dostepu-do-strony-internetowej).

## Krok 4. Zrób trzy rzeczy, zanim cokolwiek zmienisz

- Zrób zrzut ekranu z komunikatem i zapisz godzinę.
- Przypomnij sobie ostatnią zmianę: aktualizację, nową wtyczkę, zmianę hasła, pismo z hostingu.
- Sprawdź, czy istnieje kopia zapasowa. Nie przywracaj jej w ciemno, bo możesz stracić ostatnie wiadomości i zamówienia.

## A co z klientami

Gdy przerwa się przedłuża, wpisz telefon i krótką informację w wizytówce Google i na profilu firmy. Jeśli prowadzisz płatne reklamy, wstrzymaj je, bo płacisz za kliknięcia w stronę, która się nie otwiera. Sprawdź też pocztę: przy wygasłej domenie firmowe maile również nie dochodzą.

## Jak uniknąć powtórki

Włącz automatyczne odnawianie domeny, zostaw u rejestratora aktualny adres e-mail i trzymaj kopię strony poza serwerem. Jeśli nikt w firmie nie ma na to czasu, robi to [opieka nad stroną](/opieka-nad-strona).`,
  },
  {
    _id: 'strona-wolno-sie-laduje',
    slug: 'strona-wolno-sie-laduje',
    title: 'Przyspieszenie strony WordPress: co zrobić samemu i ile kosztuje zlecenie',
    seoTitle: 'Przyspieszenie strony WordPress: kroki i cena | VisiLogo',
    excerpt:
      'Wolna strona to najczęściej za ciężkie zdjęcia, za dużo wtyczek, brak pamięci podręcznej albo słaby hosting. Zmierz, popraw w tej kolejności i zobacz, kiedy lepiej to zlecić.',
    category: 'Naprawa stron',
    date: '2026-12-28',
    related: ['modernizacja-strony-internetowej', 'przeniesienie-strony-na-inny-serwer'],
    form: {
      title: 'Sprawdzimy, co spowalnia Twoją stronę',
      text: 'Podaj adres. Zmierzymy stronę bezpłatnie i powiemy, co ją hamuje. Przyspieszenie kosztuje u nas od 490 zł netto, z pomiarem przed i po.',
      need: 'Naprawa strony: przyspieszenie',
      labels: { messageHint: 'np. Strona na telefonie otwiera się kilka sekund, najgorzej galeria.' },
    },
    content: `Kolejność ma tu znaczenie. Wiele osób zaczyna od instalowania wtyczki „do przyspieszania”, a potem okazuje się, że stronę hamowały trzy ogromne zdjęcia. Zacznij od pomiaru.

## 1. Zmierz, zamiast zgadywać

Wklej adres do darmowego [PageSpeed Insights](https://pagespeed.web.dev/) i wybierz wynik dla telefonu. Od 90 punktów wynik jest dobry, poniżej 50 słaby. Zapisz go razem z datą, żeby po zmianach było z czym porównać. Zmierz też najważniejszą podstronę, nie tylko główną.

Pod wynikiem jest lista zaleceń. Najważniejsza pozycja to LCP, czyli czas, po którym widać największy element ekranu, zwykle duże zdjęcie. Google uznaje za dobry wynik do 2,5 sekundy.

## 2. Zmniejsz zdjęcia

To najczęstsza przyczyna i najtańsza naprawa. Zdjęcie prosto z telefonu waży kilka megabajtów, a na stronie powinno ważyć kilkadziesiąt do kilkuset kilobajtów.

- Zmniejsz szerokość do tej, w jakiej zdjęcie widać na stronie. Rzadko potrzeba więcej niż 2000 pikseli.
- Zapisz je jako WebP. WordPress obsługuje ten format.
- Zacznij od pierwszego zdjęcia na górze strony głównej. Ono decyduje o LCP.

## 3. Włącz pamięć podręczną

Bez niej serwer składa stronę od zera przy każdej wizycie. Sprawdź najpierw, czy Twój hosting ma ją w panelu. Jeśli nie, użyj jednej wtyczki do pamięci podręcznej. Jednej, bo dwie potrafią sobie przeszkadzać. Po włączeniu przejdź całą stronę i wyślij testowy formularz. W sklepie sprawdź też koszyk.

## 4. Przejrzyj wtyczki i dodatki

Każdy slider, czat, mapa i licznik to kolejne pliki do pobrania. Wyłączaj wtyczki po jednej i mierz ponownie. Zanim zaczniesz, zrób kopię. Wtyczki, której nikt nie używa, nie wystarczy wyłączyć, lepiej ją usunąć.

## 5. Sprawdź serwer i wersję PHP

Jeśli PageSpeed zgłasza długi czas odpowiedzi serwera, a strona ma już pamięć podręczną, powodem może być hosting. W jego panelu sprawdź wersję PHP: nowsza zwykle działa szybciej, ale zmianę zrób po kopii, bo stara wtyczka może się zatrzymać. Gdy to nie pomaga, zostaje [przeniesienie strony na inny hosting](/blog/przeniesienie-strony-na-inny-serwer).

## Kiedy samemu, a kiedy zlecić

Zdjęcia i pamięć podręczną zwykle zrobisz sam. Zlecenie ma sens, gdy po tych krokach wynik na telefonie nadal jest słaby, gdy motyw ładuje dziesiątki skryptów albo gdy strona to sklep i boisz się coś zepsuć.

## Ile kosztuje przyspieszenie strony

U nas od 490 zł netto. W tej cenie są zdjęcia, skrypty, pamięć podręczna i pomiar przed oraz po. Jeśli strona ma jeszcze inne usterki, wybierz naprawę do 5 usterek, również od 490 zł netto. Zakresy są w [cenniku](/cennik).

Uważaj na obietnicę „100 punktów” bez obejrzenia strony. Wynik zależy od motywu i dodatków, z których część może być Ci potrzebna. Ważniejsze jest, czy klient na telefonie szybko widzi ofertę i numer.`,
  },
  ...guides,
];

export const getFallbackBlogPostBySlug = (slug) =>
  fallbackBlogPosts.find((post) => post.slug === slug) || null;
