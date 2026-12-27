import React from 'react';
import Seo from '../components/Seo';
import { PageHead } from '../components/studio/ui';
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, OWNER_NAME, PHONE_DISPLAY, PHONE_HREF, POSTAL_ADDRESS } from '../lib/site';
import { HAS_ANALYTICS, HAS_GOOGLE_ADS, HAS_META_PIXEL, HAS_TRACKING, openConsentSettings } from '../lib/consent';

const PATH = '/polityka-prywatnosci';

// The policy follows the configuration in lib/site.js: a tool is described only when it is switched on.
const TOOLS = [HAS_ANALYTICS && 'Google Analytics', HAS_GOOGLE_ADS && 'Google Ads', HAS_META_PIXEL && 'piksel Meta'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' i $1');
const LEAD = HAS_TRACKING
  ? `Krótko: zbieramy to, co wpiszesz w formularz, żeby oddzwonić i przygotować wycenę. Narzędzia pomiarowe (${TOOLS}) włączamy dopiero, gdy się na to zgodzisz. Posty z Facebooka wczytują się dopiero po Twoim kliknięciu.`
  : 'Krótko: zbieramy tylko to, co wpiszesz w formularz, żeby oddzwonić i przygotować wycenę. Strona nie używa narzędzi śledzących ani reklamowych plików cookies. Posty z Facebooka wczytują się dopiero po Twoim kliknięciu.';

// Whole sentences are built here, not in the markup: the prerendered HTML joins neighbouring
// text nodes into one, and hydration then fails on a paragraph made of text plus an expression.
const TRANSFERS = `Część dostawców może przetwarzać dane poza Europejskim Obszarem Gospodarczym. Odbywa się to na podstawie mechanizmów przewidzianych w RODO, na przykład standardowych klauzul umownych. ${
  HAS_TRACKING
    ? 'Nie sprzedajemy danych. Narzędzia pomiarowe i reklamowe dostają informacje o wizycie wyłącznie za Twoją zgodą (punkt 7), nigdy treść formularza.'
    : 'Nie sprzedajemy danych i nie udostępniamy ich w celach reklamowych.'
}`;
const VOLUNTARY = `Podanie danych jest dobrowolne, ale bez numeru telefonu albo adresu e-mail nie odpowiemy na zapytanie, a bez adresu e-mail nie wyślemy raportu z audytu. Nie podejmujemy wobec nikogo decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, które wywołują skutki prawne lub podobnie istotnie wpływają na sytuację osoby (art. 22 RODO). Ocena zgłoszenia opisana w punkcie 3 jest profilowaniem, ale nie ma takich skutków: każdy dostaje zamówiony raport i może umówić rozmowę. ${
  HAS_META_PIXEL
    ? 'Jeśli zgodzisz się na piksel Meta, Meta może dopasowywać wyświetlane Ci reklamy do tego, że odwiedziłeś tę stronę.'
    : ''
}`.trim();

const PrivacyPage = () => (
  <>
    <Seo
      title="Polityka prywatności | VisiLogo"
      description="Kto jest administratorem danych, jakie dane zbiera strona visilogo.com, w jakim celu i jakie masz prawa."
      path={PATH}
    />

    <PageHead
      crumbs={[{ label: 'Polityka prywatności' }]}
      title="Polityka prywatności"
      lead={LEAD}
      wide
    />

    <section className="section section--s" aria-label="Treść polityki prywatności">
      <div className="container legal">
        <h2>1. Administrator danych</h2>
        <p>
          {`Administratorem danych osobowych jest ${OWNER_NAME}, prowadzący działalność pod nazwą VisiLogo, adres do korespondencji: ${POSTAL_ADDRESS}. W sprawach dotyczących danych napisz na `}
          <a className="link" href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
          {', zadzwoń pod numer '}
          <a className="link" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          {' albo wyślij list na adres powyżej.'}
        </p>

        <h2>2. Jakie dane zbieramy</h2>
        <ul>
          <li>Formularz kontaktowy i zapytanie o pakiet: imię lub nazwa firmy, numer telefonu, opcjonalnie adres e-mail, adres obecnej strony i treść wiadomości.</li>
          <li>Bezpłatny audyt strony: adres strony, adres e-mail, a jeśli je podasz, także imię, nazwę firmy, telefon, branżę i miasto. Do tego wynik audytu, zrzut ekranu sprawdzanej strony i informacja, czy zgodziłeś się na wiadomości marketingowe. Przy zapisie zgody zapisujemy też adres IP; do ochrony przed nadużyciami (limit audytów) używamy tylko jego skrótu (hash), z którego nie da się odczytać adresu.</li>
          <li>Formularze w reklamach na Facebooku i Instagramie: dane, które w nich wpiszesz (zwykle imię, e-mail, telefon, adres strony), i Twój wybór w polu zgody.</li>
          <li>Wiadomości i komentarze na Facebooku i Instagramie, które sam do nas wyślesz: nazwa profilu i treść wiadomości.</li>
          <li>Rezerwacja konsultacji: imię, e-mail, termin i odpowiedzi z formularza rezerwacji.</li>
          <li>Korespondencja: treść wiadomości e-mail, które wymieniamy, w tym odpowiedzi asystenta AI, oraz informacja, które wiadomości wysłaliśmy i czy je otwarto lub kliknięto link.</li>
          <li>Darmowe narzędzia (generator QR, skaner linków, szpieg reklam, baza promptów): adres e-mail oraz dane wpisane w narzędzie, na przykład adres strony.</li>
          <li>Test szybkości strony: wpisane adresy stron trafiają do usługi Google PageSpeed Insights, która zwraca wynik pomiaru, oraz do nas, bez żadnych danych kontaktowych.</li>
          <li>Źródło wizyty: do wysłanego formularza dołączamy informację, skąd trafiłeś na stronę, czyli oznaczenie kampanii z adresu (parametry UTM), nazwę serwisu, z którego przyszedłeś, i pierwszą otwartą podstronę. Nie zapisujemy identyfikatorów kliknięcia reklamy.</li>
          <li>Dane techniczne: adres IP i podstawowe informacje o przeglądarce zapisywane w dziennikach serwera przez dostawcę hostingu.</li>
          {HAS_ANALYTICS && <li>Statystyka odwiedzin, wyłącznie za Twoją zgodą: odwiedzone podstrony, przybliżona lokalizacja, rodzaj urządzenia i źródło wizyty, zbierane przez Google Analytics.</li>}
          {HAS_META_PIXEL && <li>Skuteczność reklam, wyłącznie za Twoją zgodą: informacje o odwiedzonych podstronach, kliknięciu numeru telefonu i wysłaniu formularza (bez jego treści), zbierane przez piksel Meta.</li>}
          {HAS_GOOGLE_ADS && <li>Skuteczność reklam w Google, wyłącznie za Twoją zgodą: informacja, że po kliknięciu reklamy Google wysłałeś formularz lub kliknąłeś numer telefonu (bez treści formularza), zbierana przez tag Google Ads.</li>}
        </ul>

        <h2>3. Po co i na jakiej podstawie</h2>
        <ul>
          <li>Odpowiedź na zapytanie, wycena i przygotowanie umowy: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na żądanie osoby, której dane dotyczą).</li>
          <li>Realizacja umowy i rozliczenia: art. 6 ust. 1 lit. b i c RODO.</li>
          <li>Wysłanie zamówionego raportu z audytu, odpowiedzi na Twoje pytania i przypomnień o zarezerwowanej konsultacji: art. 6 ust. 1 lit. b RODO.</li>
          <li>Wiadomości e-mail z informacjami o naszych usługach i zaproszeniem na konsultację: art. 6 ust. 1 lit. a RODO i art. 398 Prawa komunikacji elektronicznej, wyłącznie gdy zaznaczysz osobne, dobrowolne pole zgody. Zgodę możesz cofnąć w każdej chwili linkiem w każdej wiadomości albo pisząc do nas, bez wpływu na obsługę zapytania.</li>
          <li>Ocena zgłoszenia: na podstawie wyniku audytu i danych z formularza automat przypisuje zgłoszeniu wynik od 0 do 100 i dopasowuje usługę z cennika, żeby ustalić kolejność obsługi i treść wiadomości. To profilowanie na podstawie art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes: sprawna obsługa zgłoszeń). Możesz wnieść sprzeciw.</li>
          <li>Odpowiedzi asystenta AI: na pytania przesłane e-mailem lub w wiadomości odpowiada asystent oparty na sztucznej inteligencji, który zawsze przedstawia się jako AI. Sprawy wymagające decyzji, w tym ceny, płatności i reklamacje, przejmuje Michał Pakuła. Podstawa: art. 6 ust. 1 lit. b i f RODO.</li>
          <li>Rejestr zgód i wypisów, żeby wykazać, że wiadomości wysyłamy zgodnie z prawem, i nie pisać do osób, które się wypisały: art. 6 ust. 1 lit. c i f RODO.</li>
          <li>Wczytanie postów z Facebooka: art. 6 ust. 1 lit. a RODO, czyli Twoja zgoda wyrażona kliknięciem przycisku „Pokaż najnowsze posty”.</li>
          {HAS_TRACKING && <li>{`Statystyka odwiedzin i pomiar skuteczności reklam (${TOOLS}): art. 6 ust. 1 lit. a RODO, czyli Twoja zgoda wyrażona w oknie „Pliki cookies”. Możesz ją cofnąć w każdej chwili.`}</li>}
          <li>Ustalenie, które działania przynoszą zapytania (źródło wizyty dołączone do formularza): art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
          <li>Bezpieczeństwo strony i ochrona przed spamem: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
        </ul>

        <h2>4. Komu przekazujemy dane</h2>
        <p>Dane trafiają wyłącznie do dostawców, bez których strona i obsługa zapytań nie działają:</p>
        <ul>
          <li>dostawca hostingu strony, który przechowuje też dane i raporty z audytu (Netlify),</li>
          <li>narzędzie do automatyzacji, które przekazuje nam treść formularzy (Make, serwery w Unii Europejskiej),</li>
          <li>Google (arkusze, w których prowadzimy listę zgłoszeń, kalendarz i rozmowy Google Meet),</li>
          <li>dostawca poczty e-mail dla adresu w domenie visilogo.com oraz dostawca wysyłki wiadomości (Brevo, Unia Europejska),</li>
          <li>narzędzie do rezerwacji konsultacji (Calendly),</li>
          <li>dostawca modelu sztucznej inteligencji, który przygotowuje raport z audytu i odpowiedzi asystenta (Anthropic): przy audycie trafia do niego zrzut pierwszego ekranu i fragment tekstu sprawdzanej strony, bez Twoich danych kontaktowych; dostawca nie może wykorzystać tych danych do trenowania modeli,</li>
          <li>Google (pomiar szybkości strony w audycie, PageSpeed Insights), tylko adres sprawdzanej strony,</li>
          <li>komunikator Telegram, przez który dostajemy powiadomienie o nowym zgłoszeniu z formularza pogotowia stron lub promocji „Strona za 999 zł” (imię, telefon lub e-mail oraz adres strony i opis problemu albo opis firmy),</li>
          <li>dostawca systemu do wystawiania faktur, wyłącznie w przypadku zamówienia usługi,</li>
          {HAS_GOOGLE_ADS && <li>Google Ireland Ltd. (Google Ads), wyłącznie gdy zgodzisz się na pomiar skuteczności reklam,</li>}
          <li>{HAS_META_PIXEL ? 'Meta Platforms Ireland Ltd. (Facebook, Instagram), wyłącznie gdy klikniesz „Pokaż najnowsze posty” w sekcji o Facebooku albo zgodzisz się na piksel Meta,' : 'Meta Platforms Ireland Ltd. (Facebook), wyłącznie gdy klikniesz „Pokaż najnowsze posty” w sekcji o Facebooku,'}</li>
          {HAS_ANALYTICS && <li>Google Ireland Ltd. (Google Analytics), wyłącznie gdy zgodzisz się na statystykę odwiedzin,</li>}
          <li>Google (pomiar szybkości w teście strony) oraz serwis generujący kody QR, tylko w zakresie danych wpisanych w dane narzędzie.</li>
        </ul>
        <p>{TRANSFERS}</p>
        {HAS_META_PIXEL && (
          <p>
            Za zebranie danych przez piksel Meta i przekazanie ich do Meta odpowiadamy wspólnie z Meta Platforms Ireland Ltd. (współadministrowanie).
            Dalsze przetwarzanie, w tym dobór reklam, Meta prowadzi już jako samodzielny administrator, na zasadach opisanych w swojej polityce prywatności.
          </p>
        )}

        <h2>5. Jak długo przechowujemy dane</h2>
        <ul>
          <li>Zapytania i audyty, które nie zakończyły się współpracą: do 12 miesięcy od ostatniego kontaktu.</li>
          <li>Dane kontaktowe zapisane przy audycie na serwerze strony: do 30 dni (potem są już tylko w naszej liście zgłoszeń, na zasadach z poprzedniego punktu). Raport z audytu pod jego linkiem: 12 miesięcy. Zrzuty ekranu stron: do 30 dni.</li>
          <li>Rozmowy z asystentem AI: do 12 miesięcy.</li>
          <li>Adres e-mail osoby, która się wypisała: tak długo, jak to potrzebne, żeby nie wysłać do niej ponownie wiadomości marketingowej.</li>
          <li>Zapis zgody i jej cofnięcia: do 3 lat od jej wygaśnięcia, na wypadek kontroli lub sporu.</li>
          <li>Dane klientów: przez czas trwania umowy, a potem tak długo, jak wymagają tego przepisy podatkowe i rachunkowe.</li>
          <li>Dane przetwarzane na podstawie zgody: do jej cofnięcia.</li>
          {HAS_ANALYTICS && <li>Statystyka w Google Analytics: do 14 miesięcy.</li>}
        </ul>

        <h2>6. Twoje prawa</h2>
        <p>
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia. Masz prawo w każdej chwili
          wnieść sprzeciw wobec przetwarzania na podstawie prawnie uzasadnionego interesu, w tym wobec oceny zgłoszenia (profilowania).
          Zgodę marketingową możesz cofnąć w każdej chwili. Wystarczy napisać na adres e-mail z punktu 1. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2,
          00-193 Warszawa).
        </p>

        <h2>7. Pliki cookies i pamięć przeglądarki</h2>
        {HAS_TRACKING ? (
          <>
            <p>
              {`Przy pierwszej wizycie pytamy w oknie „Pliki cookies”, czy możemy włączyć narzędzia pomiarowe: ${TOOLS}. Dopóki się nie zgodzisz, przeglądarka w ogóle nie łączy się z ich serwerami i nie zapisują one żadnych plików cookies. Odmowa niczego na stronie nie blokuje.`}
            </p>
            <ul>
              {HAS_ANALYTICS && <li>Statystyka odwiedzin (Google Analytics, pliki cookies _ga): pokazuje nam, ile osób odwiedza stronę, skąd przychodzą i które podstrony czytają.</li>}
              {HAS_GOOGLE_ADS && <li>Skuteczność reklam w Google (tag Google Ads, pliki cookies _gcl_au i _gcl_aw): pokazuje nam, która reklama w wyszukiwarce Google przyniosła zapytanie lub telefon.</li>}
              {HAS_META_PIXEL && <li>Skuteczność reklam (piksel Meta, plik cookie _fbp): pokazuje nam, która reklama na Facebooku lub Instagramie przyniosła zapytanie, i pozwala Meta dobierać reklamy do osób, które odwiedziły stronę.</li>}
            </ul>
            <p>
              {'Swój wybór zmienisz w każdej chwili: '}
              <button type="button" className="link legal__button" onClick={openConsentSettings}>
                otwórz ustawienia cookies
              </button>
              {'. Sam wybór zapamiętujemy w pamięci przeglądarki, żeby nie pytać przy każdej wizycie. Po Twojej zgodzie zapisujemy tam też źródło wizyty, do zamknięcia karty.'}
            </p>
          </>
        ) : (
          <p>Strona nie używa narzędzi analitycznych ani reklamowych plików cookies.</p>
        )}
        <p>
          Baza promptów zapisuje dane firmy, które w niej wpiszesz, wyłącznie w pamięci Twojej przeglądarki, żeby nie trzeba było podawać ich ponownie.
          Możesz je usunąć, czyszcząc dane strony w przeglądarce.
        </p>
        <p>
          Sekcja „Obserwuj nas na Facebooku” pokazuje najpierw kopię posta zapisaną na naszym serwerze. Dopiero gdy klikniesz „Pokaż najnowsze posty”,
          przeglądarka połączy się z serwerami Facebooka. Meta otrzyma wtedy Twój adres IP i może zapisać własne pliki cookies na zasadach opisanych
          w swojej polityce prywatności. Twój wybór zapamiętujemy w pamięci przeglądarki, żeby przy kolejnej wizycie posty wczytały się same.
          Wyłączysz to przyciskiem „Ukryj posty”.
        </p>

        <h2>8. Dobrowolność</h2>
        <p>{VOLUNTARY}</p>

        <p className="note">Wersja polityka-v2. Ostatnia aktualizacja: 4 grudnia 2026 r.</p>
      </div>
    </section>
  </>
);

export default PrivacyPage;
