import { guides } from './guides';

// Articles shown on /blog, newest first. The text format is described in components/ArticleBody.jsx.
// Every title answers a phrase people type into Google (checked in Keyword Planner and search suggestions, 28.12.2026).
// Fields are the same as in guides.js.
export const fallbackBlogPosts = [
  {
    _id: 'aktualizacja-wordpress',
    slug: 'aktualizacja-wordpress',
    title: 'Aktualizacja WordPressa krok po kroku: jak nie zepsuć strony i ile to kosztuje',
    seoTitle: 'Aktualizacja WordPressa krok po kroku i cena | VisiLogo',
    excerpt:
      'Kopia, wtyczki, WordPress, test formularza. Pokazujemy kolejność, ręczną aktualizację przez FTP, zmianę wersji PHP i to, co zrobić, gdy strona po aktualizacji przestała działać.',
    category: 'Opieka',
    date: '2026-12-31',
    related: ['wordpress-wystapil-blad-krytyczny', 'opieka-nad-strona-wordpress', 'usuwanie-wirusow-wordpress'],
    form: {
      title: 'Boisz się kliknąć „Aktualizuj”?',
      text: 'Podaj adres strony. Sprawdzimy ją bezpłatnie i podamy cenę aktualizacji, zanim cokolwiek zmienimy. Jeśli strona już nie działa po aktualizacji, naprawiamy ją od 490 zł netto. Haseł na razie nie wysyłaj.',
      need: 'Aktualizacja WordPressa',
      labels: {
        message: 'Kiedy strona była ostatnio aktualizowana?',
        messageHint: 'np. Chyba dwa lata temu. Panel pokazuje 14 aktualizacji, a strona ma sklep.',
        send: 'Poproś o sprawdzenie',
        done: 'Sprawdzimy stronę i odpowiemy w ciągu jednego dnia roboczego. Jeśli strona właśnie nie działa, zadzwoń od razu.',
      },
    },
    content: `Aktualizacja WordPressa to zwykle kilka kliknięć. Psuje się wtedy, gdy strona długo leżała odłogiem albo gdy nikt nie zrobił kopii. Najnowsza wersja to [7.2 z 8 grudnia 2026](https://wordpress.org/download/releases/) i tylko ona jest w pełni wspierana.

## Zanim klikniesz: 4 rzeczy

1. **Kopia plików i bazy danych.** Pobierz ją na komputer albo do chmury. Kopia w hostingu też jest dobra, jeśli wiesz, jak z niej przywrócić stronę.
2. **Wersja PHP.** WordPress [zaleca PHP 8.3 lub nowsze](https://wordpress.org/about/requirements/). Uruchomi się też na 7.4, ale ta wersja nie dostaje już poprawek bezpieczeństwa. Swoją sprawdzisz w panelu: Narzędzia, Stan witryny, Informacje, Serwer.
3. **Zmiany w plikach.** Jeśli ktoś dopisywał kod bezpośrednio w plikach WordPressa, aktualizacja go usunie. To samo dotyczy motywu zmienianego bez tak zwanego motywu potomnego. Nie wiesz? Zapytaj wykonawcę strony.
4. **Spokojna pora.** Rano w dzień roboczy, nie w piątek wieczorem i nie w środku kampanii reklamowej.

## Aktualizacja z panelu

1. Wejdź w Kokpit, Aktualizacje.
2. Zaktualizuj wtyczki, najlepiej po jednej. Po każdej ważnej, na przykład od sklepu lub formularza, otwórz stronę i sprawdź, czy działa.
3. Zaktualizuj WordPressa. Nie zamykaj karty, dopóki nie zobaczysz potwierdzenia.
4. Zaktualizuj motyw i wtyczki, które dopiero teraz pokazały nową wersję.
5. Wyczyść pamięć podręczną, jeśli strona jej używa.

Jednej kolejności dobrej dla każdej strony nie ma. [Dokumentacja WordPressa](https://wordpress.org/documentation/article/updating-wordpress/) mówi to wprost: część wtyczek trzeba podnieść przed WordPressem, a część wymaga jego nowej wersji. Przy sklepie przeczytaj opis zmian wtyczki, zanim zaczniesz.

Jeśli aktualizacja ma przeskoczyć kilka dużych wersji, zrób ją najpierw na kopii testowej. Wiele hostingów tworzy taką kopię w panelu.

## Co sprawdzić po aktualizacji

- Strona główna i dwie podstrony, na telefonie i na komputerze.
- Formularz: wyślij wiadomość i upewnij się, że doszła.
- W sklepie: koszyk i zamówienie testowe.
- Logowanie do panelu.

Formularz psuje się najciszej. Strona wygląda dobrze, a zapytania nie dochodzą. Co wtedy zrobić, opisujemy w poradniku [formularz WordPress nie wysyła wiadomości](/blog/formularz-kontaktowy-wordpress-nie-dziala).

## Ręczna aktualizacja przez FTP

Potrzebna, gdy przycisk w panelu nie działa.

1. Zrób kopię i wyłącz wtyczki.
2. Pobierz paczkę z wordpress.org i rozpakuj ją na komputerze.
3. Usuń z serwera foldery \`wp-admin\` i \`wp-includes\` i wgraj nowe.
4. Z nowego folderu \`wp-content\` wgraj tylko pliki, nadpisując stare. **Nie usuwaj swojego \`wp-content\`**, bo są tam zdjęcia, motyw i wtyczki.
5. Wgraj pozostałe pliki z głównego folderu paczki. Twój \`wp-config.php\` zostaje bez zmian.
6. Wejdź na \`/wp-admin\`. Jeśli WordPress poprosi o aktualizację bazy danych, potwierdź.
7. Włącz wtyczki.

## Aktualizacja PHP

PHP zmienia się na hostingu, a nie w WordPressie. Najpierw zaktualizuj WordPressa, motyw i wtyczki, dopiero potem podnieś PHP. Przejdź o jedną wersję, sprawdź stronę i idź dalej. Gdy coś przestanie działać, wróć w panelu hostingu do poprzedniej wersji i poszukaj wtyczki, która nie nadąża.

## Strona nie działa po aktualizacji

- **Napis o przerwie technicznej nie znika.** Aktualizacja została przerwana. Upewnij się, że już nie trwa, i usuń plik \`.maintenance\` z głównego folderu strony. Plik jest ukryty, więc włącz w menedżerze plików pokazywanie ukrytych.
- **„W witrynie wystąpił błąd krytyczny”.** Zwykle zawiodła jedna wtyczka lub motyw. Kroki są w poradniku o [błędzie krytycznym](/blog/wordpress-wystapil-blad-krytyczny).
- **Strona się rozjechała.** Wyczyść pamięć podręczną strony i przeglądarki. Jeśli to nie pomoże, sprawdź, czy aktualizacja motywu nie nadpisała czyichś zmian.
- **Nic nie pomaga.** Przywróć kopię sprzed aktualizacji. W sklepie najpierw spisz zamówienia, które przyszły później, bo kopia je skasuje.

## Czy można włączyć automatyczne aktualizacje

Małe poprawki bezpieczeństwa WordPress instaluje sam. Dla wtyczek automat włącza się osobno przy każdej, na liście wtyczek. To rozsądne przy prostych dodatkach. Przy sklepie, rezerwacjach i formularzach lepiej, żeby ktoś zobaczył stronę zaraz po zmianie.

## Ile kosztuje aktualizacja WordPressa

- **Jednorazowo:** godzina prac kosztuje u nas 150 zł netto, rozliczana co 15 minut. Ile czasu potrzeba, mówimy po bezpłatnym sprawdzeniu strony. Zależy to od liczby wtyczek i od tego, jak stara jest strona.
- **Co miesiąc:** [opieka nad stroną](/opieka-nad-strona) od 249 zł netto miesięcznie. W cenie są aktualizacje, kopie zapasowe, monitoring i 30 minut zmian w treści.
- **Gdy strona już nie działa:** [naprawa](/naprawa-stron-internetowych) od 490 zł netto.

Zrób to samodzielnie, jeśli strona jest prosta, masz kopię i ostatnie aktualizacje były kilka tygodni temu. Oddaj komuś, jeśli to sklep, jeśli aktualizacji nie było od lat albo jeśli nie wiesz, jak przywrócić kopię.`,
  },
  {
    _id: 'strona-wizytowka-cena',
    slug: 'strona-wizytowka-cena',
    title: 'Strona wizytówka: cena, co zawiera i kiedy firmie wystarczy',
    seoTitle: 'Strona wizytówka: cena i zakres 2026 | VisiLogo',
    excerpt:
      'U nas strona wizytówka kosztuje od 1 900 zł netto i powstaje w 7–10 dni roboczych. Zobacz, co jest w tej kwocie, ile zapłacisz razem za pierwszy rok i kiedy lepiej wybrać coś innego.',
    category: 'Ceny',
    date: '2026-12-29',
    related: ['ile-kosztuje-strona-internetowa', 'ile-kosztuje-utrzymanie-strony-internetowej', 'strona-nie-wyswietla-sie-w-google'],
    form: {
      title: 'Bezpłatna wycena wizytówki',
      text: 'Napisz, czym zajmuje się firma i co klient ma znaleźć na stronie. Odpowiemy z konkretną kwotą i powiemy wprost, jeśli wizytówka Ci nie wystarczy.',
      need: 'Nowa strona: wizytówka',
      labels: {
        website: 'Obecna strona, jeśli jest',
        message: 'Czym zajmuje się firma?',
        messageHint: 'np. Gabinet fizjoterapii, 5 usług, cennik i zdjęcia mam. Potrzebny telefon, mapa i formularz.',
        send: 'Poproś o wycenę',
        done: 'Przygotujemy wycenę i odpowiemy w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, zadzwoń od razu.',
      },
    },
    content: `Strona wizytówka to jedna strona, na której klient w minutę sprawdza, co robisz, gdzie jesteś i jak się z Tobą skontaktować. U nas kosztuje od 1 900 zł netto. Poniżej jest to, co obejmuje ta kwota, i koszty, o których łatwo zapomnieć.

## Co jest w cenie 1 900 zł netto

- Jedna długa strona, do 6 sekcji, z projektem dopasowanym do branży.
- Wersja na telefon i tablet.
- Formularz kontaktowy i przycisk „Zadzwoń”.
- Mapa dojazdu i godziny otwarcia.
- Certyfikat SSL i podpięcie domeny.
- Podstawowe ustawienia pod Google i statystyki odwiedzin.
- 2 rundy poprawek.

Termin to 7–10 dni roboczych. Najczęściej przedłuża go czekanie na zdjęcia i opisy, a nie samo budowanie strony.

## Ile zapłacisz razem za pierwszy rok

- **Strona:** od 1 900 zł netto, raz.
- **Domena i hosting:** dla małej firmy zwykle około 370–650 zł netto rocznie, płatne u dostawcy. Skąd te kwoty i jak je obniżyć, piszemy w poradniku [ile kosztuje utrzymanie strony](/blog/ile-kosztuje-utrzymanie-strony-internetowej).
- **Teksty:** od 600 zł netto, jeśli mamy je napisać od zera. Gdy masz własne opisy, tej pozycji nie ma.
- **Logo:** od 990 zł netto, tylko jeśli firma go nie ma.

Z własnymi tekstami i logo wychodzi więc od około 2 300 zł netto w pierwszym roku, a w kolejnych sama domena i hosting. Opieka techniczna jest dobrowolna i przy prostej wizytówce [często niepotrzebna](/blog/opieka-nad-strona-wordpress).

## Co powinno być na wizytówce

1. **Co robisz i dla kogo.** W pierwszym zdaniu, zwykłymi słowami. „Naprawa pralek w Radomiu, dojazd tego samego dnia” mówi więcej niż „Kompleksowe rozwiązania dla domu”.
2. **Telefon widoczny od razu.** Na komórce jako przycisk, nie jako obrazek.
3. **Lista usług z cenami.** Choćby „od”. Bez cen część osób zadzwoni do kogoś, kto je podał.
4. **Prawdziwe zdjęcia.** Twoja praca, lokal, zespół. Zdjęcie z banku obrazów wygląda tak samo u konkurencji.
5. **Dowód.** Opinie, uprawnienia, realizacje.
6. **Gdzie i kiedy.** Adres albo obszar dojazdu, godziny, mapa.

## Kiedy wizytówka wystarczy

- Klienci trafiają do Ciebie z polecenia, z ulicy albo z Facebooka i chcą tylko sprawdzić firmę.
- Masz jedną główną usługę lub kilka bardzo podobnych.
- Dopiero zaczynasz i nie wiesz jeszcze, co będzie się sprzedawać.

## Kiedy to za mało

Jedna strona trudno pokazuje się w Google na wiele różnych haseł. Jeśli robisz łazienki, dachy i elewacje, a klienci szukają każdej z tych rzeczy osobno, potrzebujesz osobnych podstron. U nas to strona firmowa, od 3 490 zł netto, do 6 podstron. Porównanie wszystkich wariantów jest w poradniku [ile kosztuje strona internetowa](/blog/ile-kosztuje-strona-internetowa).

Wizytówkę można później rozbudować. Warto o to zapytać przed zamówieniem, bo przy niektórych kreatorach i szablonach rozbudowa oznacza robienie strony od nowa.

## A może za darmo

Są dwie uczciwe drogi bez wykonawcy:

- **Wizytówka w Mapach Google.** Jest bezpłatna i dla firmy lokalnej to pierwsza rzecz do zrobienia, także gdy masz stronę. Nie zastępuje jej: układ jest taki sam jak u konkurencji, a obok Ciebie widać inne firmy.
- **Darmowy kreator stron.** Dobry na próbę. Zwykle dostajesz adres z nazwą kreatora i jego reklamę, a własna domena wymaga płatnego planu. Policz też swój czas.

Jeśli budżet jest zerowy, zacznij od Map Google. Strona ma sens, gdy jeden dodatkowy klient w miesiącu pokryje jej koszt.

## O co zapytać wykonawcę

1. Czy cena jest stała i co dokładnie może ją podnieść?
2. Czy domena będzie zapisana na moją firmę?
3. Czy po zapłacie dostanę pełny dostęp do strony?
4. Ile rund poprawek jest w cenie?
5. Ile zapłacę w drugim roku i komu?

Niska cena z obowiązkowym abonamentem potrafi po dwóch latach wyjść drożej niż strona kupiona raz. Porównuj sumę za dwa lata, nie samą pierwszą fakturę.

## Co przygotować

Nazwę i opis firmy, listę usług z cenami, 5–10 zdjęć, telefon, adres i godziny. Z takim zestawem da się podać konkretną kwotę i zacząć od razu. Pełny zakres pakietów jest w [cenniku](/cennik).`,
  },
  {
    _id: 'opieka-nad-strona-wordpress',
    slug: 'opieka-nad-strona-wordpress',
    title: 'Opieka nad stroną WordPress: co obejmuje, ile kosztuje i kiedy jej nie potrzebujesz',
    seoTitle: 'Opieka nad stroną WordPress: zakres i cena 2026 | VisiLogo',
    excerpt:
      'U nas opieka kosztuje od 249 zł netto miesięcznie. Zobacz, co powinno być w takiej kwocie, o co zapytać wykonawcę przed podpisaniem umowy i co zrobić samemu, jeśli abonament się nie opłaca.',
    category: 'Opieka',
    date: '2026-12-29',
    related: ['ile-kosztuje-utrzymanie-strony-internetowej', 'usuwanie-wirusow-wordpress', 'strona-wolno-sie-laduje'],
    form: {
      title: 'Sprawdzimy, czego potrzebuje Twoja strona',
      text: 'Przegląd na start jest bezpłatny. Podaj adres, a powiemy, czy strona ma zaległe aktualizacje i ważny certyfikat i czy opieka od 249 zł netto miesięcznie ma u Ciebie sens. Haseł na razie nie wysyłaj.',
      need: 'Opieka nad stroną',
      labels: {
        message: 'Kto teraz zajmuje się stroną?',
        messageHint: 'np. Nikt od dwóch lat. WordPress, 8 podstron, ceny zmieniamy raz w miesiącu.',
        send: 'Poproś o bezpłatny przegląd',
        done: 'Sprawdzimy stronę i odpowiemy w ciągu jednego dnia roboczego. Jeśli strona właśnie nie działa, zadzwoń od razu.',
      },
    },
    content: `Opieka nad stroną to stała miesięczna opłata za to, że ktoś aktualizuje stronę, robi kopie zapasowe, zauważa awarie i wprowadza drobne zmiany. U nas kosztuje od 249 zł netto miesięcznie. Nie każda strona jej potrzebuje, więc na końcu jest też lista rzeczy do zrobienia samemu.

## Co powinna obejmować opieka

- **Aktualizacje WordPressa, wtyczek i motywu.** Razem ze sprawdzeniem po każdej z nich, czy strona i formularz nadal działają. Samo kliknięcie „Aktualizuj” to nie opieka.
- **Kopie zapasowe.** Plików i bazy, trzymane poza serwerem strony. Kopia na tym samym serwerze przepada razem z nim.
- **Monitoring.** Ktoś ma wiedzieć o awarii przed Twoim klientem.
- **Certyfikat i domena.** Pilnowanie terminów, żeby strona nie zniknęła przez nieopłaconą fakturę.
- **Zmiany w treści.** Ustalona liczba minut lub godzin na ceny, zdjęcia i godziny otwarcia.
- **Czas reakcji.** Zapisany w umowie, a nie „najszybciej, jak się da”.

## Czy WordPress nie aktualizuje się sam

Częściowo. Małe poprawki bezpieczeństwa samego WordPressa domyślnie instalują się automatycznie. Wtyczki już nie: automatyczną aktualizację trzeba włączyć osobno przy każdej z nich, a płatne wtyczki często przestają się aktualizować po wygaśnięciu licencji.

Automat nie sprawdzi też, czy po aktualizacji działa formularz. Strona może wyglądać dobrze i przez miesiąc nie wysłać ani jednego zapytania.

Jest jeszcze PHP, czyli język, w którym działa WordPress. Jego wersję zmienia się na hostingu, nie w panelu strony. Wersja 8.2 przestaje dostawać poprawki bezpieczeństwa [z końcem 2026 roku](https://www.php.net/supported-versions.php), a starsze już ich nie mają. Swoją sprawdzisz w panelu WordPressa: Narzędzia, Stan witryny, zakładka Informacje, sekcja Serwer.

## Ile kosztuje opieka u nas

- **Opieka, 249 zł netto miesięcznie.** Aktualizacje co miesiąc, kopia co tydzień, monitoring, certyfikat i domena, 30 minut zmian w treści. Reakcja na awarię w 1 dzień roboczy.
- **Opieka Plus, 390 zł netto miesięcznie.** To samo, a do tego 2 godziny zmian, codzienna kopia, miesięczny raport z odwiedzin i zapytań, test szybkości co kwartał. Reakcja tego samego dnia roboczego.
- **Pakiet 5 godzin, 690 zł netto jednorazowo.** Bez abonamentu, ważny 6 miesięcy. Dla kogoś, kto ma listę zmian, a nie potrzebuje stałej opieki.

Umowa trwa minimum 3 miesiące, potem obowiązuje miesięczne wypowiedzenie. Zajmujemy się też stronami, których nie robiliśmy. Osobno płacisz za hosting i domenę, a nowe podstrony i większe przebudowy wyceniamy oddzielnie. Pełny zakres jest na stronie [opieka nad stroną](/opieka-nad-strona).

Ile kosztują sama domena i hosting, liczymy w poradniku [ile kosztuje utrzymanie strony](/blog/ile-kosztuje-utrzymanie-strony-internetowej).

## O co zapytać przed podpisaniem umowy

1. Gdzie są kopie zapasowe i kiedy ostatnio ktoś sprawdził, czy da się z nich przywrócić stronę?
2. Co dokładnie jest w cenie, gdy strona padnie albo ktoś się na nią włamie, a co jest płatne osobno?
3. Ile czasu na zmiany mam w miesiącu i co się dzieje z niewykorzystanym? U nas nie przechodzi na kolejny miesiąc.
4. Na kogo są zarejestrowane domena i hosting? Powinny być na Twoją firmę.
5. Co dostanę po zakończeniu umowy? Powinny to być aktualna kopia strony i wszystkie dostępy.

Jeśli wykonawca nie odpowie na pierwsze pytanie, płacisz za spokój, którego nie ma.

## Kiedy opieka się opłaca

- Strona przynosi zapytania albo rezerwacje i dzień przerwy to realna strata.
- Masz sklep, konta klientów lub formularz z danymi osobowymi.
- Często zmieniasz ceny, ofertę albo zdjęcia.
- Nikt w firmie nie ma dostępu do panelu albo nikt nie pamięta, kiedy były ostatnie aktualizacje.

Dla porównania: u nas usunięcie jednej usterki kosztuje od 199 zł netto, a [oczyszczenie strony z wirusa](/blog/usuwanie-wirusow-wordpress) od 990 zł netto. Opieka nie daje gwarancji, że nic się nie stanie. Zmniejsza ryzyko i skraca przerwę.

## Kiedy nie warto

Przy prostej wizytówce, która zmienia się raz na dwa lata i nie jest głównym źródłem klientów, abonament to za dużo. Wystarczy godzina w miesiącu:

1. Zrób kopię plików i bazy i pobierz ją na swój komputer albo do chmury.
2. [Zaktualizuj wtyczki, motyw i WordPressa](/blog/aktualizacja-wordpress). Najlepiej rano w dzień roboczy, nie w piątek po południu.
3. Otwórz stronę na telefonie i wyślij do siebie wiadomość przez formularz.
4. Usuń wtyczki, których nie używasz.
5. Sprawdź datę ważności domeny i certyfikatu.

Ustaw przypomnienie w kalendarzu. Jeśli trzeci raz z rzędu je przesuniesz, to znak, że lepiej to komuś oddać.

## Jak wygląda przekazanie strony

Zaczynamy od przeglądu: aktualizacje, kopie, zabezpieczenia. Jeśli coś trzeba najpierw naprawić, podajemy osobną cenę przed rozpoczęciem prac. Potem ustawiamy kopie i monitoring. Start zajmuje 3 dni robocze.

Potrzebny będzie dostęp do panelu WordPressa i hostingu. Najlepiej załóż osobne konto, które po zakończeniu współpracy po prostu usuniesz. Nie masz haseł? Zacznij od poradnika [nie mam dostępu do strony](/blog/nie-mam-dostepu-do-strony-internetowej).`,
  },
  {
    _id: 'usuwanie-wirusow-wordpress',
    slug: 'usuwanie-wirusow-wordpress',
    title: 'Usuwanie wirusów z WordPressa: jak oczyścić zhakowaną stronę krok po kroku',
    seoTitle: 'Usuwanie wirusów z WordPressa krok po kroku | VisiLogo',
    excerpt:
      'Usunięcie podejrzanego pliku zwykle nie wystarcza, bo wirus wraca furtką, której nikt nie zamknął. Oto kolejność: zabezpiecz, wyczyść, zamknij drogę wejścia, zdejmij ostrzeżenie Google.',
    category: 'Awarie',
    date: '2026-12-28',
    related: ['strona-internetowa-nie-dziala', 'nie-mam-dostepu-do-strony-internetowej', 'wordpress-wystapil-blad-krytyczny'],
    form: {
      title: 'Strona jest zainfekowana?',
      text: 'Podaj adres i napisz, co widzisz. Sprawdzimy ją bezpłatnie i podamy cenę, zanim cokolwiek zmienimy. Usunięcie wirusa z zabezpieczeniem strony kosztuje od 990 zł netto. Haseł na razie nie wysyłaj.',
      need: 'Naprawa strony: wirus lub włamanie',
      labels: { messageHint: 'np. Na telefonie strona otwiera obcy sklep, a Google pokazuje ostrzeżenie.' },
    },
    content: `Najpierw dwie rzeczy, których nie rób: nie usuwaj całej strony i nie wgrywaj w ciemno starej kopii. Pierwsze kasuje dowody i treści, drugie często przywraca stronę razem z dziurą, przez którą ktoś wszedł.

## Po czym poznać, że strona ma wirusa

- Otwiera obcy sklep, kasyno albo reklamy, czasem tylko na telefonie albo tylko po wejściu z Google.
- Google lub przeglądarka pokazuje czerwone ostrzeżenie o niebezpiecznej witrynie.
- Po wpisaniu w Google \`site:twojafirma.pl\` widzisz podstrony, których nie tworzyłeś, na przykład o lekach albo po japońsku.
- W panelu jest administrator, którego nie znasz.
- Hosting zablokował konto albo pisze o wysyłaniu spamu.

Sama strona może przy tym wyglądać normalnie. Sprawdź ją na telefonie z wyłączonym Wi-Fi, w oknie prywatnym, wchodząc z wyników Google, a nie z zakładki. Zajrzyj też do Search Console, do raportu „Problemy dotyczące bezpieczeństwa”.

## 1. Zabezpiecz to, co jest

1. Zrób kopię plików i bazy w obecnym stanie i oznacz ją jako zainfekowaną. Przyda się, gdy czyszczenie usunie za dużo.
2. Napisz do hostingu. Zapytaj, kiedy zauważyli problem, czy mają kopie z wcześniejszych dni i czy mogą zachować logi serwera.
3. Włącz tryb przerwy technicznej albo poproś o to hosting, żeby strona nie szkodziła klientom.
4. Wstrzymaj płatne reklamy, które na nią prowadzą.

## 2. Zmień hasła, ale z czystego komputera

Najpierw przeskanuj komputer, z którego logujesz się do strony. Potem zmień hasła do hostingu, FTP, bazy danych, wszystkich administratorów WordPressa i skrzynki, na którą przychodzi odzyskiwanie hasła. Nowe hasło do bazy trzeba też wpisać w pliku \`wp-config.php\`, inaczej strona przestanie się łączyć z bazą.

W tym samym pliku wymień tak zwane klucze i sole, czyli osiem linii od \`AUTH_KEY\` do \`NONCE_SALT\`. To wylogowuje wszystkich, także włamywacza, który ma otwartą sesję.

## 3. Wyczyść pliki

Najpewniejsza metoda to nie szukać wirusa w każdym pliku, tylko podmienić wszystko, co da się pobrać na nowo.

1. **Rdzeń WordPressa.** Usuń foldery \`wp-admin\` i \`wp-includes\` i wgraj je ze świeżej paczki z wordpress.org, w tej samej wersji. Podmień też pliki PHP w głównym folderze, oprócz \`wp-config.php\`.
2. **Wtyczki i motyw.** Usuń je i zainstaluj ponownie z oryginalnego źródła. Ustawienia zwykle zostają w bazie. Motyw robiony na zamówienie trzeba porównać z czystą kopią od wykonawcy.
3. **Folder \`wp-content/uploads\`.** Powinny w nim być zdjęcia i dokumenty. Plik z końcówką \`.php\` jest tu podejrzany. Zanim go usuniesz, sprawdź, czy nie utworzyła go któraś z wtyczek.
4. **\`wp-config.php\` i \`.htaccess\`.** Przeczytaj je w całości. Szukaj obcych adresów, bardzo długich ciągów przypadkowych znaków i przekierowań, których nie ustawiałeś. Pliki \`.htaccess\` mogą być też w podfolderach.
5. **\`wp-content/mu-plugins\`.** Wtyczki z tego folderu działają zawsze i nie da się ich wyłączyć zwykłym przyciskiem w panelu. Łatwo go przeoczyć.

## 4. Wyczyść bazę i konta

- Usuń administratorów, których nie znasz. Ich wpisy przypisz do swojego konta.
- Sprawdź w Ustawieniach adres strony, adres e-mail administratora i domyślną rolę nowych użytkowników. Powinien to być Subskrybent, nie Administrator.
- Poszukaj w treściach i widżetach obcych skryptów i linków.
- Przejrzyj zaplanowane zadania. Nieznane zadanie potrafi co noc pobierać wirusa od nowa.

Na koniec uruchom skaner, na przykład wtyczkę Wordfence. Traktuj go jako kontrolę, nie jako całe czyszczenie: skanery przeoczają dobrze ukryte furtki.

## 5. Zamknij drogę, którą ktoś wszedł

To krok najczęściej pomijany i powód, dla którego wirus wraca po tygodniu.

- Zaktualizuj WordPressa, wtyczki, motyw i wersję PHP.
- Usuń wtyczki i motywy, których nie używasz. Wyłączona wtyczka nadal leży na serwerze.
- Pozbądź się płatnych wtyczek pobranych „za darmo” z obcych stron. Często mają furtkę w środku.
- Włącz dwuetapowe logowanie dla administratorów.
- Sprawdź inne strony na tym samym koncie hostingowym. Jedna zapomniana strona testowa może zarażać pozostałe.

## 6. Zdejmij ostrzeżenie Google

Zrób to dopiero po czyszczeniu. W Search Console, w raporcie „Problemy dotyczące bezpieczeństwa”, kliknij „Poproś o sprawdzenie” i opisz, co zostało zrobione. Sprawdź tam też, czy włamywacz nie dodał siebie jako właściciela witryny.

[Według Google](https://web.dev/articles/request-a-review?hl=pl) sprawdzenie po phishingu trwa około jednego dnia, po złośliwym oprogramowaniu kilka dni, a po włamaniu ze spamem nawet kilka tygodni. Zbyt wczesna prośba tylko wydłuża czas z ostrzeżeniem.

## Czy trzeba to komuś zgłosić

Jeśli na stronie są dane klientów, na przykład zamówienia, konta albo wiadomości z formularza, włamanie może być naruszeniem ochrony danych. Administrator danych ma wtedy [72 godziny od stwierdzenia naruszenia](https://www.edpb.europa.eu/sme/assess-the-risks/data-breaches_pl) na zgłoszenie go do UODO, chyba że ryzyko dla tych osób jest mało prawdopodobne. Ocenę zapisz, nawet jeśli nie zgłaszasz, a w razie wątpliwości zapytaj prawnika.

## Kopia zapasowa: kiedy wystarczy

Przywrócenie kopii ma sens, gdy wiesz, kiedy doszło do włamania, i masz kopię sprzed tej daty. Infekcja często trwa tygodniami, zanim ktoś ją zauważy, więc wczorajsza kopia bywa już zarażona. Po przywróceniu i tak zrób kroki 2 i 5.

## Ile kosztuje usunięcie wirusa

U nas od 990 zł netto. Zaczynamy w ciągu 24 godzin, a termin to do 72 godzin. W cenie jest czyszczenie plików i bazy, zmiana haseł, zabezpieczenie strony i raport, co się stało. Szczegóły są na stronie [naprawa stron](/naprawa-stron-internetowych).

Samodzielne czyszczenie ma sens przy prostej wizytówce i dostępie do hostingu. Oddaj to komuś, gdy strona to sklep, gdy wirus wrócił po pierwszym czyszczeniu albo gdy nie wiesz, co jest na serwerze. Pytaj każdego wykonawcę o jedno: co zrobi, żeby wirus nie wrócił.`,
  },
  {
    _id: 'ile-kosztuje-strona-internetowa',
    slug: 'ile-kosztuje-strona-internetowa',
    title: 'Ile kosztuje strona internetowa dla firmy w 2026 roku',
    seoTitle: 'Ile kosztuje strona internetowa dla firmy? 2026 | VisiLogo',
    excerpt:
      'U nas strona wizytówka kosztuje od 1 900 zł netto, strona firmowa z podstronami od 3 490 zł, a rozbudowana od 6 900 zł. Zobacz, co jest w tych kwotach, co płaci się osobno i jak porównać oferty.',
    category: 'Ceny',
    date: '2026-12-28',
    related: ['strona-wizytowka-cena', 'ile-kosztuje-utrzymanie-strony-internetowej', 'modernizacja-strony-internetowej'],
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

- **Strona wizytówka, od 1 900 zł netto.** Jedna strona z opisem usług, zdjęciami, mapą i formularzem. Wystarcza, gdy masz jedną główną usługę albo klienci trafiają do Ciebie z polecenia. Szczegóły: [strona wizytówka, cena i zakres](/blog/strona-wizytowka-cena).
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
- **Obca treść, reklamy, przekierowanie gdzie indziej.** To najpewniej włamanie. Zobacz, [jak usunąć wirusa z WordPressa](/blog/usuwanie-wirusow-wordpress).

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
