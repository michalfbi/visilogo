// Guides written for people who type a concrete problem into Google (December 2026 on).
// Topics come from Google's own search suggestions, facts from the pages linked in the text.
// Text format: see components/ArticleBody.jsx. Fields on top of the older articles:
//   seoTitle – shorter title for the results page, related – slugs of guides and service pages to read next,
//   form – heading, lead and `need` of the form under the text.
export const guides = [
  {
    _id: 'wordpress-wystapil-blad-krytyczny',
    slug: 'wordpress-wystapil-blad-krytyczny',
    title: 'WordPress: „W witrynie wystąpił błąd krytyczny”. Co zrobić po kolei',
    seoTitle: 'W witrynie wystąpił błąd krytyczny: co zrobić | VisiLogo',
    excerpt:
      'Ten komunikat zwykle oznacza, że zawiodła jedna wtyczka, motyw albo wersja PHP, a treść strony jest cała. Oto kolejność kroków, która najszybciej przywraca stronę, także gdy nie możesz wejść do panelu.',
    category: 'Awarie',
    date: '2026-12-27',
    related: ['formularz-kontaktowy-wordpress-nie-dziala', 'nie-mam-dostepu-do-strony-internetowej'],
    form: {
      title: 'Nie chcesz robić tego samodzielnie?',
      text: 'Podaj adres strony. Sprawdzimy bezpłatnie, co ją zatrzymało, i podamy cenę, zanim cokolwiek zmienimy. Błąd całej strony naprawiamy od 490 zł netto.',
      need: 'Naprawa strony: błąd krytyczny WordPress',
    },
    content: `Najpierw to, co uspokaja: błąd krytyczny zatrzymuje wyświetlanie strony, ale nie kasuje treści. Teksty, zdjęcia i zamówienia leżą w bazie danych i w plikach na serwerze. Nie instaluj WordPressa od nowa i niczego nie usuwaj.

## 1. Przypomnij sobie ostatnią zmianę

Błąd pojawia się prawie zawsze po czymś: aktualizacji wtyczki, zmianie motywu, wklejeniu kodu albo podniesieniu wersji PHP na hostingu. Część aktualizacji dzieje się sama, w nocy. Jeśli wiesz, co się zmieniło, przejdź od razu do kroku, który to cofa.

## 2. Poszukaj maila od WordPressa

WordPress od wersji 5.2 ma tryb odzyskiwania. Gdy wykryje błąd, wysyła na adres administratora wiadomość ze specjalnym linkiem. Po zalogowaniu przez ten link wadliwa wtyczka lub motyw są wstrzymane tylko dla Ciebie, więc możesz je wyłączyć w panelu.

- Sprawdź skrzynkę administratora strony, a nie tę, na którą przychodzą zapytania od klientów. To często inny adres.
- Zajrzyj do spamu. [Dokumentacja WordPressa](https://wordpress.org/documentation/article/recovery-mode/) wprost ostrzega, że ten mail może tam trafić albo nie dojść wcale.
- W treści maila jest nazwa wtyczki lub motywu, który zawiódł. Zapisz ją, nawet jeśli link już nie działa.

## 3. Nie ma maila? Wyłącz wtyczkę przez pliki

Potrzebujesz panelu hostingu i menedżera plików (albo programu FTP).

1. Zrób kopię plików i bazy albo sprawdź, czy hosting ma kopię z wczoraj.
2. Wejdź do folderu \`wp-content/plugins\`.
3. Zmień nazwę folderu podejrzanej wtyczki, na przykład \`nazwa-wtyczki\` na \`nazwa-wtyczki-off\`. WordPress wyłączy ją sam.
4. Odśwież stronę. Jeśli działa, masz winnego.
5. Nie wiesz, która to wtyczka? Zmień nazwę całego folderu \`plugins\` na \`plugins-off\`. Gdy strona ruszy, przywróć nazwę i włączaj wtyczki w panelu po jednej.

Jeśli wyłączenie wtyczek nic nie dało, zrób to samo z folderem aktywnego motywu w \`wp-content/themes\`. Musi tam zostać przynajmniej jeden domyślny motyw, na który WordPress się przełączy.

## 4. Sprawdź wersję PHP

Gdy błąd pojawił się bez żadnej Twojej zmiany, zajrzyj do ustawień PHP w panelu hostingu. Hostingi wycofują stare wersje, a starsza wtyczka potrafi się wtedy zatrzymać. Powrót do poprzedniej wersji przywraca stronę na chwilę. Docelowo trzeba zaktualizować albo wymienić to, co nie działa z nową.

## 5. Odczytaj dokładną przyczynę

Jeśli dalej nie wiesz, co zawiodło, włącz zapis błędów. W pliku \`wp-config.php\`, nad linią kończącą edycję, ustaw:

- \`define('WP_DEBUG', true);\`
- \`define('WP_DEBUG_LOG', true);\`
- \`define('WP_DEBUG_DISPLAY', false);\`

Odśwież stronę i otwórz plik \`wp-content/debug.log\`. Linia z „PHP Fatal error” podaje ścieżkę do pliku, a w niej nazwę wtyczki lub motywu. Po naprawie wyłącz zapis i usuń ten plik, bo zdradza szczegóły Twojej strony.

## Czego nie robić

- Nie przywracaj starej kopii całej strony, zanim nie sprawdzisz, co stracisz. W sklepie to mogą być zamówienia z ostatnich dni.
- Nie aktualizuj wszystkiego naraz „może pomoże”. Trudniej wtedy znaleźć przyczynę. Bezpieczną kolejność opisujemy w poradniku o [aktualizacji WordPressa](/blog/aktualizacja-wordpress).
- Nie usuwaj wtyczki, jeśli nie wiesz, co robi. Zmiana nazwy folderu wystarczy i da się ją cofnąć.

## Kiedy oddać to komuś

Gdy nie masz dostępu do hostingu, gdy błąd wraca po włączeniu potrzebnej wtyczki albo gdy strona zarabia i każda godzina kosztuje. Przygotuj adres strony, informację, co się ostatnio zmieniło, i nazwę hostingu. To skraca diagnozę bardziej niż cokolwiek innego.`,
  },
  {
    _id: 'formularz-kontaktowy-wordpress-nie-dziala',
    slug: 'formularz-kontaktowy-wordpress-nie-dziala',
    title: 'Formularz kontaktowy WordPress nie działa? Znajdź przyczynę w 15 minut',
    seoTitle: 'Formularz kontaktowy WordPress nie działa | VisiLogo',
    excerpt:
      'Formularz pokazuje „wysłano”, a mail nie dochodzi? Zwykle winna jest wysyłka poczty z serwera, a nie sam formularz. Ten test pokaże, w którym miejscu ginie wiadomość i co ustawić.',
    category: 'Awarie',
    date: '2026-12-27',
    related: ['strona-nie-wyswietla-sie-w-google', 'wordpress-wystapil-blad-krytyczny'],
    form: {
      title: 'Sprawdzimy Twój formularz bezpłatnie',
      text: 'Podaj adres strony, a powiemy, gdzie giną wiadomości i ile kosztuje naprawa. Formularz, który nie wysyła, naprawiamy od 199 zł netto.',
      need: 'Naprawa strony: formularz nie wysyła',
    },
    content: `Popsuty formularz to usterka, o której dowiadujesz się ostatni. Klient widzi „Dziękujemy, wiadomość wysłana”, Ty nie widzisz nic. Zanim zaczniesz zmieniać ustawienia, sprawdź, gdzie dokładnie urywa się droga wiadomości.

## Test: trzy próby

1. Wyślij formularz ze swojej strony, wpisując prywatny adres, na przykład z Gmaila. Zapisz godzinę.
2. Zajrzyj do spamu w skrzynce, na którą mają przychodzić zapytania. Sprawdź też zakładki „Oferty” i „Społeczności”, jeśli to Gmail.
3. Zmień w ustawieniach formularza adres odbiorcy na inny, najlepiej w innej firmie pocztowej, i wyślij jeszcze raz.

## Co oznacza wynik

- **Formularz się kręci albo pokazuje błąd.** Problem jest na stronie: konflikt wtyczek, stary skrypt, źle ustawiona ochrona przed spamem. Wyłącz na chwilę wtyczkę do pamięci podręcznej i spróbuj ponownie.
- **Pokazuje „wysłano”, a mail nie przychodzi nigdzie.** Serwer nie wysyła poczty albo robi to w sposób, który inni odrzucają. To najczęstszy przypadek.
- **Mail jest w spamie.** Wiadomość wychodzi, ale skrzynka odbiorcy jej nie ufa.
- **Na drugi adres dochodzi, na główny nie.** Sprawdź literówkę w adresie, pełną skrzynkę i filtry.

## Dlaczego „wysłano” nie znaczy „doszło”

WordPress domyślnie oddaje wiadomość serwerowi hostingu i na tym kończy pracę. Nie wie, co stało się dalej. Tymczasem Gmail i inne skrzynki sprawdzają, czy serwer ma prawo wysyłać pocztę z Twojej domeny. [Google opisuje to wprost](https://knowledge.workspace.google.com/admin/support/troubleshooting/troubleshoot-gmail-not-getting-contact-form-messages?hl=pl): zwykle zawodzi nie formularz, tylko sposób wysłania wiadomości.

## Naprawa: trzy ustawienia

### 1. Nadawca z Twojej domeny

W polu „Od” musi stać adres z domeny strony, na przykład \`formularz@twojafirma.pl\`. Częsty błąd to wpisanie tam adresu klienta albo własnego adresu z Gmaila. Skrzynki traktują to jak podszywanie się. Adres klienta wstaw w polu „Odpowiedz do” (Reply-To), wtedy odpowiesz mu jednym kliknięciem.

### 2. Wysyłka przez SMTP

Zainstaluj wtyczkę do SMTP i podaj dane prawdziwej skrzynki z Twojej domeny: serwer, login i hasło znajdziesz w panelu poczty na hostingu. Od tej chwili strona wysyła wiadomości tak samo jak Twój program pocztowy. Większość takich wtyczek ma przycisk do wysłania testowej wiadomości.

### 3. Rekordy SPF i DKIM w domenie

SPF to wpis w DNS, który mówi, kto może wysyłać pocztę z Twojej domeny. DKIM to podpis pod każdą wiadomością. Hosting zwykle ma w panelu gotowy przycisk do obu. Uważaj na jedno: rekord SPF może być tylko jeden. Jeśli masz pocztę w Google albo Microsoft i formularz na hostingu, oba źródła dopisuje się do tego samego wpisu.

## Zabezpiecz się na przyszłość

Włącz zapisywanie zgłoszeń w bazie strony. Część wtyczek formularzy robi to od razu, do Contact Form 7 służy dodatek Flamingo. Nawet gdy poczta zawiedzie, wiadomości zostaną w panelu. Pamiętaj tylko, że to dane osobowe: usuwaj stare zgłoszenia i wspomnij o nich w polityce prywatności.

I wyślij do siebie testową wiadomość raz w miesiącu. Trwa to minutę, a popsuty formularz potrafi milczeć przez pół roku.`,
  },
  {
    _id: 'nie-mam-dostepu-do-strony-internetowej',
    slug: 'nie-mam-dostepu-do-strony-internetowej',
    title: 'Jak odzyskać stronę internetową i domenę, gdy wykonawca nie odpowiada',
    seoTitle: 'Jak odzyskać stronę internetową i domenę | VisiLogo',
    excerpt:
      'Strona, domena, hosting i poczta to cztery osobne rzeczy, często u czterech różnych firm. Sprawdź, co jest zapisane na Ciebie, i odzyskuj dostęp w tej kolejności.',
    category: 'Dostęp',
    date: '2026-12-27',
    related: ['przeniesienie-strony-na-inny-serwer', 'ile-kosztuje-utrzymanie-strony-internetowej'],
    form: {
      title: 'Pomożemy ustalić, co da się odzyskać',
      text: 'Podaj adres strony. Sprawdzimy bezpłatnie, gdzie jest domena i hosting i od czego zacząć. Haseł na razie nie wysyłaj.',
      need: 'Naprawa strony: brak dostępu',
    },
    content: `Zanim napiszesz do wykonawcy dziesiątego maila, ustal, czego dokładnie Ci brakuje. „Strona” to w praktyce cztery rzeczy, a każdą odzyskuje się inaczej.

- **Domena**, czyli adres. Najważniejsza, bo od niej zależą strona i poczta.
- **Hosting**, czyli miejsce, w którym leżą pliki.
- **Panel strony**, na przykład logowanie do WordPressa.
- **Poczta** w Twojej domenie, czasem u jeszcze innego dostawcy.

## Krok 1. Sprawdź, na kogo jest domena

Dla adresów .pl wejdź na [dns.pl/whois](https://www.dns.pl/whois) i wpisz domenę. Zobaczysz rejestratora, czyli firmę, w której domena jest obsługiwana, i datę końca opłaconego okresu. Jeśli abonentem jest firma, zwykle widać jej nazwę. Dane osób fizycznych są ukryte, więc wtedy zapytaj rejestratora, czy to Ty jesteś abonentem.

Zapisz datę. Jeśli do końca okresu zostało kilka tygodni, to jest teraz Twoja najpilniejsza sprawa. Po terminie domena .pl przestaje działać i masz zwykle 30 dni na jej odnowienie, zanim będzie mógł ją zarejestrować ktoś inny.

## Krok 2. Domena jest na Ciebie

To dobra sytuacja, nawet jeśli nie masz hasła do panelu. Napisz do rejestratora jako abonent i poproś o odzyskanie dostępu. Przygotuj dokument firmy i starą fakturę.

Możesz też przenieść domenę do innego rejestratora. Potrzebny jest do tego kod authinfo. Według [zasad rejestru domeny .pl](https://www.dns.pl/prawa_abonenta_domeny_pl) rejestrator ma go wydać na żądanie abonenta niezwłocznie i nie może uzależniać tego od dodatkowej opłaty. Jeśli odmawia mimo spełnienia procedury, abonent może złożyć pisemną reklamację do NASK.

## Krok 3. Domena jest na wykonawcę

Tu bez jego zgody się nie obejdzie, bo zmianę abonenta potwierdzają obie strony. Co działa w praktyce:

1. Jedno krótkie pismo z konkretem: nazwa domeny, prośba o przepisanie na Twoją firmę, termin 7 lub 14 dni. Mailem i listem poleconym.
2. Dowody, że to Twoja nazwa: faktury za stronę i domenę, umowa, wpis firmy do rejestru.
3. Jeśli milczy, porozmawiaj z prawnikiem. Przy nazwie firmy lub znaku towarowym masz mocniejszą pozycję, niż się wydaje.

Równolegle nie wstrzymuj firmy: możesz ruszyć pod drugim adresem i wrócić do starego, gdy go odzyskasz.

## Krok 4. Hosting i pliki

Poszukaj na wyciągu bankowym i w mailach, komu płacisz za serwer. Jeśli płacisz sam, konto jest Twoje i hosting przywróci dostęp po weryfikacji. Jeśli płacił wykonawca, hosting nie wyda Ci plików bez jego zgody. Zostaje wtedy odtworzenie strony z tego, co widać publicznie, a treści i zdjęcia da się zwykle uratować.

Zrób to od razu, póki strona jeszcze działa: zapisz podstrony do PDF i skopiuj teksty.

## Krok 5. Panel WordPressa

Najłatwiejsza część. Użyj opcji „Nie pamiętasz hasła?”. Gdy mail idzie na adres wykonawcy, wystarczy dostęp do hostingu: hasło i adres administratora można zmienić w bazie danych.

## Po odzyskaniu

- Zmień hasła do domeny, hostingu, panelu i poczty.
- Usuń konta, których nie znasz.
- Sprawdź, czy masz kopię zapasową u siebie, a nie tylko na serwerze.
- Wpisz swój mail jako kontakt u rejestratora. Tam przychodzą przypomnienia o opłacie.

Przy następnej umowie dopisz jedno zdanie: domena i hosting są rejestrowane na zamawiającego, a dostęp jest przekazywany przy odbiorze strony.`,
  },
  {
    _id: 'strona-nie-wyswietla-sie-w-google',
    slug: 'strona-nie-wyswietla-sie-w-google',
    title: 'Dlaczego moja strona nie wyświetla się w Google? Sprawdź to w tej kolejności',
    seoTitle: 'Dlaczego moja strona nie wyświetla się w Google? | VisiLogo',
    excerpt:
      'Są trzy różne problemy, które wyglądają tak samo: Google nie zna strony, zna ją, ale nie dodał do wyników, albo pokazuje ją daleko. Każdy naprawia się inaczej.',
    category: 'Google',
    date: '2026-12-27',
    related: ['strona-niezabezpieczona-co-zrobic', 'formularz-kontaktowy-wordpress-nie-dziala'],
    form: {
      title: 'Sprawdzimy, co blokuje Twoją stronę',
      text: 'Podaj adres. Powiemy bezpłatnie, czy to blokada techniczna, brak treści, czy po prostu za wcześnie, i co z tym zrobić.',
      need: 'Naprawa strony: brak w Google',
    },
    content: `Wpisujesz w Google nazwę usługi i swojej strony nie widzisz. Zanim zapłacisz komukolwiek za „pozycjonowanie”, zrób jeden test. Wpisz w wyszukiwarkę \`site:twojafirma.pl\`, bez spacji po dwukropku.

- **Brak wyników:** Google najpewniej nie ma Twojej strony w swojej bazie. Czytaj kroki 1–3.
- **Jest tylko strona główna:** podstrony czekają albo zostały pominięte. Krok 3.
- **Są wszystkie podstrony:** strona jest w Google, tylko daleko w wynikach. Krok 4.

Ten test jest przybliżony. Dokładną odpowiedź daje Google Search Console, darmowe narzędzie dla właścicieli stron.

## 1. Sprawdź, czy strona sama się nie ukrywa

To najczęstsza blokada na nowych stronach. Podczas budowy ktoś zaznacza opcję, która prosi wyszukiwarki, żeby nie dodawały strony, i zapomina ją wyłączyć przy starcie.

- W WordPressie wejdź w Ustawienia, potem Czytanie i zobacz, czy pole o nieindeksowaniu witryny jest puste.
- Otwórz \`twojafirma.pl/robots.txt\`. Linia \`Disallow: /\` pod \`User-agent: *\` oznacza zakaz odwiedzania całej strony.
- W kodzie strony (prawy przycisk, „Pokaż źródło strony”) poszukaj słowa \`noindex\`.

## 2. Zgłoś stronę

Załóż Search Console, potwierdź, że strona jest Twoja, i dodaj mapę strony, zwykle \`twojafirma.pl/sitemap.xml\`. Potem wklej adres najważniejszej podstrony na górze ekranu i poproś o zindeksowanie. [Google podaje](https://support.google.com/webmasters/answer/7440203?hl=pl), że dodanie nowych treści może potrwać kilka dni. Przy zupełnie nowej domenie bywa to znacznie dłużej.

## 3. Odczytaj powód w raporcie

W Search Console, w raporcie „Strony”, przy każdym adresie bez indeksu stoi przyczyna. Dwie z nich mylą najwięcej osób:

- **Strona wykryta, obecnie niezindeksowana.** Google wie o adresie, ale jeszcze tam nie zajrzał. Pomaga czas i linki prowadzące do tej podstrony: z menu, z innych podstron, z profili firmy.
- **Strona zeskanowana, ale jeszcze niezindeksowana.** Google przeczytał stronę i jej nie dodał. To nie musi być błąd, Google nie dodaje wszystkiego. Jeśli jednak dotyczy ważnej podstrony, zwykle warto ją rozbudować: konkretny zakres, ceny, zdjęcia, odpowiedzi na pytania klientów, zamiast trzech ogólnych zdań.

Nie twórz kilkudziesięciu podstron różniących się tylko nazwą miasta. Google traktuje takie strony jak spam i może przez nie gorzej ocenić całą witrynę.

## 4. Strona jest w Google, ale nikt jej nie widzi

Wtedy pytanie brzmi nie „czy”, tylko „na jakie hasło”. Nowa strona małej firmy rzadko wygra na „hydraulik”, za to ma szansę na „wymiana pieca gazowego Skarżysko”. Trzy rzeczy, które dają najwięcej:

1. Osobna podstrona dla każdej usługi, z jej nazwą w tytule.
2. Wizytówka Google z aktualnym adresem strony, godzinami i opiniami. Przy zapytaniach lokalnych mapa pokazuje się nad zwykłymi wynikami.
3. Wzmianki o firmie z linkiem w miejscach, które i tak Cię znają: dostawcy, izby, lokalne media, partnerzy.

## 5. Strona była w Google i zniknęła

To inna sprawa i trzeba działać szybciej. Sprawdź w Search Console zakładki „Ręczne działania” i „Problemy dotyczące bezpieczeństwa”. Potem przypomnij sobie, czy nie było ostatnio zmiany strony, domeny albo adresów podstron. Nowa strona bez przekierowań ze starych adresów to klasyczny powód nagłego spadku.

## Komu nie ufać

Nikt nie może zagwarantować pierwszego miejsca w Google. Jeśli ktoś dzwoni z taką obietnicą i umową na rok, zapytaj, na jakie hasła i co dokładnie zrobi na stronie.`,
  },
  {
    _id: 'ile-kosztuje-utrzymanie-strony-internetowej',
    slug: 'ile-kosztuje-utrzymanie-strony-internetowej',
    title: 'Ile kosztuje utrzymanie strony internetowej rocznie? Liczby z cenników, 2026',
    seoTitle: 'Ile kosztuje utrzymanie strony internetowej? 2026 | VisiLogo',
    excerpt:
      'Prosta strona firmowa to zwykle od około 190 do 650 zł netto rocznie za domenę i hosting. Sama domena potrafi w drugim roku kosztować 20 razy więcej niż w pierwszym. Pokazujemy, skąd bierze się różnica.',
    category: 'Ceny',
    date: '2026-12-27',
    related: ['opieka-nad-strona-wordpress', 'przeniesienie-strony-na-inny-serwer', 'ile-kosztuje-strona-internetowa'],
    form: {
      title: 'Chcesz, żeby ktoś pilnował strony za Ciebie?',
      text: 'Aktualizacje, kopie, certyfikat, domena i drobne zmiany od 249 zł netto miesięcznie. Podaj adres, a powiemy bezpłatnie, czy to ma sens w Twoim przypadku.',
      need: 'Opieka nad stroną',
    },
    content: `Strona ma dwa koszty stałe, bez których zniknie: domenę i hosting. Wszystko inne jest wyborem. Ceny poniżej odczytaliśmy z cenników dwóch dużych firm 27 grudnia 2026 roku. Wszystkie są netto.

## Domena .pl: patrz na cenę odnowienia

- [cyber_Folks](https://cyberfolks.pl/domeny/cennik/): pierwszy rok 9,90 zł, każdy następny 199 zł.
- [OVHcloud](https://www.ovhcloud.com/pl/domains/tld/pl/): pierwszy rok 16,69 zł, odnowienie 58,99 zł.

Ta sama usługa, a w drugim roku różnica wynosi 140 zł. Domena działa identycznie u każdego rejestratora, więc przed zakupem szukaj w cenniku słowa „odnowienie”, a nie „rejestracja”. Jeśli już przepłacasz, domenę można przenieść bez przerwy w działaniu strony.

## Hosting: ten sam mechanizm

- cyber_Folks: pakiety dla małych stron po okresie promocyjnym kosztują 279–449 zł rocznie. Na start najtańszy jest za 9 zł na trzy miesiące.
- [OVHcloud](https://www.ovhcloud.com/pl/web-hosting/): pakiet Starter z WordPressem około 133 zł rocznie przy odnowieniu, pakiet Perso około 307 zł.

Najtańsze pakiety mają haczyki: mało miejsca, jedną lub dwie skrzynki pocztowe, wolniejszy serwer. Dla wizytówki to wystarczy. Dla strony z galerią i blogiem zwykle nie.

## Certyfikat SSL

Powinien kosztować 0 zł. Darmowe certyfikaty wystarczają zwykłej stronie firmowej i większość hostingów odnawia je sama. Jeśli widzisz na fakturze kilkaset złotych za SSL, zapytaj, co dokładnie w tym jest.

## Razem za rok

- **Minimum:** domena i mały hosting w tańszej firmie, około 190 zł.
- **Typowo:** domena i pakiet dla małej firmy, około 370–650 zł.
- **Pierwszy rok z promocjami:** nawet około 80 zł, bo OVHcloud dodaje domenę do hostingu za darmo na rok. Dlatego druga faktura tak zaskakuje.

To koszt bez niczyjej pracy: strona stoi, ale nikt jej nie aktualizuje.

## Opieka techniczna: kiedy warto

Strona na WordPressie potrzebuje aktualizacji, kopii zapasowych i kogoś, kto zauważy awarię. Masz trzy drogi:

1. **Robisz to sam.** Liczy się około godziny miesięcznie i dyscyplina. Koszt: Twój czas.
2. **Płacisz za awarie.** Tanio, dopóki nic się nie dzieje. U nas pojedyncza usterka kosztuje od 199 zł, a ratunek po włamaniu od 990 zł.
3. **Stała opieka.** U nas od 249 zł miesięcznie, czyli około 3 000 zł rocznie. W zamian są aktualizacje, cotygodniowa kopia, monitoring, pilnowanie certyfikatu i domeny oraz 30 minut zmian w treści co miesiąc.

Jeśli masz jednostronicową wizytówkę, która zmienia się raz na dwa lata, stała opieka jest przesadą. Opłaca się, gdy strona przynosi zapytania, ma sklep lub rezerwacje albo gdy regularnie zmieniasz ceny i ofertę. Pełny zakres, pytania do wykonawcy i listę do zrobienia samemu znajdziesz w poradniku [opieka nad stroną WordPress](/blog/opieka-nad-strona-wordpress).

## Jak zapłacić mniej

- Porównaj cenę odnowienia domeny i w razie czego ją przenieś.
- Usuń dodatki dopisane przy zakupie: płatną ochronę danych, drugi pakiet poczty, dodatkowe końcówki domeny, których nie używasz.
- Sprawdź, czy nie płacisz dwa razy: za hosting u dostawcy i za „utrzymanie” u wykonawcy, który go nie zapewnia.
- Pilnuj terminu. Przywrócenie domeny po wygaśnięciu bywa dużo droższe niż zwykłe odnowienie.

Najważniejsze: domena i hosting powinny być zarejestrowane na Twoją firmę, a faktury przychodzić do Ciebie. Oszczędność na utrzymaniu nie jest warta strony, której nie możesz zabrać ze sobą.`,
  },
  {
    _id: 'strona-niezabezpieczona-co-zrobic',
    slug: 'strona-niezabezpieczona-co-zrobic',
    title: '„Strona niezabezpieczona”: co to znaczy i jak to naprawić, gdy to Twoja strona',
    seoTitle: 'Strona niezabezpieczona: co zrobić, gdy to Twoja | VisiLogo',
    excerpt:
      'Ostrzeżenie w przeglądarce ma trzy różne przyczyny: brak certyfikatu, wygasły certyfikat albo pojedyncze elementy ładowane po staremu. Sprawdź, który przypadek jest Twój.',
    category: 'Awarie',
    date: '2026-12-27',
    related: ['strona-nie-wyswietla-sie-w-google', 'wordpress-wystapil-blad-krytyczny'],
    form: {
      title: 'Usuniemy to ostrzeżenie',
      text: 'Podaj adres strony. Sprawdzimy bezpłatnie, co je wywołuje. Naprawa certyfikatu to u nas Szybka poprawka od 199 zł netto.',
      need: 'Naprawa strony: ostrzeżenie „Niezabezpieczona”',
    },
    content: `Jeśli widzisz ten komunikat na cudzej stronie, nie wpisuj tam haseł ani danych karty i tyle. Jeśli na własnej, czytaj dalej, bo Twoi klienci widzą to samo i część z nich zawraca.

## Co przeglądarka próbuje powiedzieć

Połączenie między odwiedzającym a stroną nie jest szyfrowane albo nie da się tego potwierdzić. To nie znaczy, że strona ma wirusa. Znaczy, że dane z formularza mogłyby zostać po drodze podejrzane.

## Który to przypadek

### „Niezabezpieczona” obok adresu, strona działa normalnie

Strona otwiera się przez \`http://\` zamiast \`https://\`. Dopisz ręcznie \`https://\` przed adresem.

- Działa bez ostrzeżenia: certyfikat jest, brakuje tylko przekierowania. W panelu hostingu włącz opcję wymuszania HTTPS.
- Nie działa: certyfikatu nie ma. W panelu hostingu poszukaj „SSL” lub „Let’s Encrypt” i włącz darmowy certyfikat dla domeny, w wersji z www i bez www.

### Pełnoekranowe ostrzeżenie „Połączenie nie jest prywatne”

Kliknij szczegóły i przeczytaj kod błędu.

- \`ERR_CERT_DATE_INVALID\`: certyfikat wygasł. Odnów go w panelu hostingu i sprawdź, dlaczego nie odnowił się sam.
- \`ERR_CERT_COMMON_NAME_INVALID\`: certyfikat jest wystawiony na inny adres, często tylko na wersję bez www.
- Błąd widzi jedna osoba, inni nie: niech sprawdzi datę i godzinę w swoim komputerze.

### Certyfikat jest, a ostrzeżenie zostaje

To mieszana treść: strona jest bezpieczna, ale zdjęcie, czcionka albo skrypt ładuje się przez \`http://\`. Zdarza się po przejściu na HTTPS, gdy w treści zostały stare adresy. W WordPressie sprawdź najpierw Ustawienia, Ogólne: oba adresy strony mają zaczynać się od \`https://\`. Potem trzeba podmienić stare adresy w bazie, po zrobieniu kopii.

## Dlaczego certyfikaty wygasają coraz częściej

Kiedyś certyfikat kupowało się na rok i zapominało. Od 15 marca 2026 nowy certyfikat może być ważny najwyżej 200 dni, od marca 2027 będzie to 100 dni, a od 2029 już 47. Takie terminy przyjęło stowarzyszenie wystawców certyfikatów i producentów przeglądarek.

Praktyczny wniosek: ręczne odnawianie przestaje mieć sens. Upewnij się, że hosting robi to automatycznie. Jeśli ktoś co roku wgrywał Ci certyfikat „z ręki”, to rozwiązanie zacznie zawodzić kilka razy w roku.

## Jak sprawdzić, czy naprawa się udała

1. Otwórz stronę w oknie prywatnym, w wersji z www i bez www.
2. Wejdź na dwie lub trzy podstrony, w tym na kontakt z formularzem.
3. Wpisz adres z \`http://\` i zobacz, czy sam zmienia się na \`https://\`.

Jeśli masz Search Console, sprawdź też, czy Google widzi stronę pod adresem z \`https://\`.`,
  },
  {
    _id: 'przeniesienie-strony-na-inny-serwer',
    slug: 'przeniesienie-strony-na-inny-serwer',
    title: 'Przeniesienie strony na inny hosting bez przerwy i bez utraty poczty',
    seoTitle: 'Przeniesienie strony na inny hosting: krok po kroku | VisiLogo',
    excerpt:
      'Przy zmianie hostingu rzadko ginie strona, a często ginie poczta. Oto kolejność, w której przenosi się stronę, żeby klienci niczego nie zauważyli, i lista rzeczy do sprawdzenia przed anulowaniem starej umowy.',
    category: 'Poradnik',
    date: '2026-12-27',
    related: ['ile-kosztuje-utrzymanie-strony-internetowej', 'nie-mam-dostepu-do-strony-internetowej'],
    form: {
      title: 'Przeniesiemy stronę za Ciebie',
      text: 'Podaj adres strony i napisz, dokąd chcesz ją przenieść. Sprawdzimy, co po drodze może się zepsuć. Przeniesienie strony z bazą, domeną i pocztą kosztuje od 390 zł netto.',
      need: 'Przeniesienie strony na inny hosting',
    },
    content: `Najpierw rozróżnienie, które oszczędza nerwów: hosting i domena to osobne usługi. Możesz przenieść samą stronę, a domenę zostawić tam, gdzie jest. Zmieniasz wtedy tylko wpis, który mówi, gdzie strona leży.

Zanim zaczniesz, zapytaj nowy hosting, czy przenosi strony bezpłatnie. Wiele firm robi to dla nowych klientów i przy zwykłym WordPressie to najtańsza droga.

## Przed przeprowadzką: spisz, co masz

- Gdzie zarejestrowana jest domena i kto ma do niej hasło.
- Gdzie działa poczta. Jeśli na starym hostingu, przenosisz także skrzynki.
- Wersję PHP i rozmiar strony.
- Wszystkie wpisy DNS domeny. Zrób zrzut ekranu całej listy, w tym MX, SPF i DKIM. To one odpowiadają za pocztę.

## Kolejność, która działa

1. **Kopia.** Pobierz pliki i bazę danych na swój komputer.
2. **Nowy hosting.** Wgraj kopię i podłącz bazę. Stara strona cały czas działa.
3. **Test przed przełączeniem.** Nowy hosting zwykle daje adres tymczasowy. Sprawdź podstrony, formularz i logowanie do panelu.
4. **Skrzynki pocztowe.** Załóż te same adresy na nowym serwerze i skopiuj wiadomości, zanim przełączysz domenę.
5. **Skróć czas pamiętania DNS.** Dzień wcześniej ustaw wartość TTL na niską, na przykład 300 sekund. Zmiana rozejdzie się wtedy szybciej.
6. **Przełączenie.** Zmień wpis A tak, żeby wskazywał nowy serwer. Jeśli zmieniasz całe serwery DNS, najpierw przepisz na nowe wszystkie wpisy ze zrzutu ekranu.
7. **Certyfikat.** Włącz SSL na nowym hostingu zaraz po przełączeniu.

## Zamroź zmiany na jeden dzień

Między zrobieniem kopii a przełączeniem nie dodawaj treści. W sklepie zaplanuj to na godzinę z najmniejszym ruchem i włącz krótką przerwę, bo zamówienie złożone na starym serwerze nie pojawi się na nowym.

## Nie wyłączaj starego hostingu od razu

Zostaw go jeszcze na dwa tygodnie. Przed anulowaniem umowy sprawdź:

- czy maile dochodzą i wychodzą, także do osób z Gmailem,
- czy formularz na stronie wysyła wiadomości (po zmianie serwera [często przestaje](/blog/formularz-kontaktowy-wordpress-nie-dziala)),
- czy strona ma kłódkę w wersji z www i bez www,
- czy masz własną kopię zapasową u siebie.

I upewnij się, że domena nie jest częścią pakietu, który anulujesz.

## Kiedy przeprowadzka nie pomoże

Jeśli strona jest wolna, najpierw [zmierz przyczynę](/blog/strona-wolno-sie-laduje). Ciężkie zdjęcia będą tak samo ciężkie na każdym serwerze. Hosting zmieniaj wtedy, gdy serwer wolno odpowiada, często pada albo gdy cena po promocji wzrosła kilkukrotnie.

Jeśli strona jest zainfekowana, najpierw ją oczyść. Inaczej przeniesiesz wirusa razem z plikami.`,
  },
];
