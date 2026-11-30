import React from 'react';
import Seo from '../components/Seo';
import { PageHead } from '../components/studio/ui';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { HAS_ADS, HAS_ANALYTICS, HAS_TRACKING, openConsentSettings } from '../lib/consent';

const PATH = '/polityka-prywatnosci';

// The policy follows the configuration in lib/site.js: a tool is described only when it is switched on.
const TOOLS = [HAS_ANALYTICS && 'Google Analytics', HAS_ADS && 'piksel Meta'].filter(Boolean).join(' i ');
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
const VOLUNTARY = `Podanie danych jest dobrowolne, ale bez numeru telefonu nie będziemy mogli oddzwonić w sprawie zapytania. ${
  HAS_ADS
    ? 'Nie podejmujemy decyzji w sposób zautomatyzowany. Jeśli zgodzisz się na piksel Meta, Meta może dopasowywać wyświetlane Ci reklamy do tego, że odwiedziłeś tę stronę.'
    : 'Nie podejmujemy decyzji w sposób zautomatyzowany i nie profilujemy.'
}`;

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
          {'Administratorem danych osobowych jest Michał Pakuła, działający pod marką VisiLogo, Kielce, województwo świętokrzyskie. W sprawach dotyczących danych możesz zadzwonić pod numer '}
          <a className="link" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          {' albo napisać przez '}
          <a className="link" href="/#contact">formularz kontaktowy</a>.
        </p>

        <h2>2. Jakie dane zbieramy</h2>
        <ul>
          <li>Formularz kontaktowy i zapytanie o pakiet: imię lub nazwa firmy, numer telefonu, opcjonalnie adres e-mail, adres obecnej strony i treść wiadomości.</li>
          <li>Darmowe narzędzia (generator QR, skaner linków, szpieg reklam, baza promptów): adres e-mail oraz dane wpisane w narzędzie, na przykład adres strony.</li>
          <li>Test szybkości strony: wpisane adresy stron trafiają do usługi Google PageSpeed Insights, która zwraca wynik pomiaru, oraz do nas, bez żadnych danych kontaktowych.</li>
          <li>Źródło wizyty: do wysłanego formularza dołączamy informację, skąd trafiłeś na stronę, czyli oznaczenie kampanii z adresu (parametry UTM), nazwę serwisu, z którego przyszedłeś, i pierwszą otwartą podstronę. Nie zapisujemy identyfikatorów kliknięcia reklamy.</li>
          <li>Dane techniczne: adres IP i podstawowe informacje o przeglądarce zapisywane w dziennikach serwera przez dostawcę hostingu.</li>
          {HAS_ANALYTICS && <li>Statystyka odwiedzin, wyłącznie za Twoją zgodą: odwiedzone podstrony, przybliżona lokalizacja, rodzaj urządzenia i źródło wizyty, zbierane przez Google Analytics.</li>}
          {HAS_ADS && <li>Skuteczność reklam, wyłącznie za Twoją zgodą: informacje o odwiedzonych podstronach, kliknięciu numeru telefonu i wysłaniu formularza (bez jego treści), zbierane przez piksel Meta.</li>}
        </ul>

        <h2>3. Po co i na jakiej podstawie</h2>
        <ul>
          <li>Odpowiedź na zapytanie, wycena i przygotowanie umowy: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na żądanie osoby, której dane dotyczą).</li>
          <li>Realizacja umowy i rozliczenia: art. 6 ust. 1 lit. b i c RODO.</li>
          <li>Informacje o ofercie: art. 6 ust. 1 lit. a RODO, wyłącznie gdy zaznaczysz dobrowolną zgodę. Zgodę możesz cofnąć w każdej chwili, bez wpływu na obsługę zapytania.</li>
          <li>Wczytanie postów z Facebooka: art. 6 ust. 1 lit. a RODO, czyli Twoja zgoda wyrażona kliknięciem przycisku „Pokaż najnowsze posty”.</li>
          {HAS_TRACKING && <li>{`Statystyka odwiedzin i pomiar skuteczności reklam (${TOOLS}): art. 6 ust. 1 lit. a RODO, czyli Twoja zgoda wyrażona w oknie „Pliki cookies”. Możesz ją cofnąć w każdej chwili.`}</li>}
          <li>Ustalenie, które działania przynoszą zapytania (źródło wizyty dołączone do formularza): art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
          <li>Bezpieczeństwo strony i ochrona przed spamem: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
        </ul>

        <h2>4. Komu przekazujemy dane</h2>
        <p>Dane trafiają wyłącznie do dostawców, bez których strona i obsługa zapytań nie działają:</p>
        <ul>
          <li>dostawca hostingu strony (Netlify),</li>
          <li>narzędzie do automatyzacji, które przekazuje nam treść formularzy (Make, serwery w Unii Europejskiej),</li>
          <li>{HAS_ADS ? 'Meta Platforms Ireland Ltd. (Facebook, Instagram), wyłącznie gdy klikniesz „Pokaż najnowsze posty” w sekcji o Facebooku albo zgodzisz się na piksel Meta,' : 'Meta Platforms Ireland Ltd. (Facebook), wyłącznie gdy klikniesz „Pokaż najnowsze posty” w sekcji o Facebooku,'}</li>
          {HAS_ANALYTICS && <li>Google Ireland Ltd. (Google Analytics), wyłącznie gdy zgodzisz się na statystykę odwiedzin,</li>}
          <li>Google (pomiar szybkości w teście strony) oraz serwis generujący kody QR, tylko w zakresie danych wpisanych w dane narzędzie.</li>
        </ul>
        <p>{TRANSFERS}</p>
        {HAS_ADS && (
          <p>
            Za zebranie danych przez piksel Meta i przekazanie ich do Meta odpowiadamy wspólnie z Meta Platforms Ireland Ltd. (współadministrowanie).
            Dalsze przetwarzanie, w tym dobór reklam, Meta prowadzi już jako samodzielny administrator, na zasadach opisanych w swojej polityce prywatności.
          </p>
        )}

        <h2>5. Jak długo przechowujemy dane</h2>
        <ul>
          <li>Zapytania, które nie zakończyły się współpracą: do 12 miesięcy od ostatniego kontaktu.</li>
          <li>Dane klientów: przez czas trwania umowy, a potem tak długo, jak wymagają tego przepisy podatkowe i rachunkowe.</li>
          <li>Dane przetwarzane na podstawie zgody: do jej cofnięcia.</li>
          {HAS_ANALYTICS && <li>Statystyka w Google Analytics: do 14 miesięcy.</li>}
        </ul>

        <h2>6. Twoje prawa</h2>
        <p>
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz wniesienia sprzeciwu.
          Zgodę marketingową możesz cofnąć w każdej chwili. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2,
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
              {HAS_ADS && <li>Skuteczność reklam (piksel Meta, plik cookie _fbp): pokazuje nam, która reklama na Facebooku lub Instagramie przyniosła zapytanie, i pozwala Meta dobierać reklamy do osób, które odwiedziły stronę.</li>}
            </ul>
            <p>
              {'Swój wybór zmienisz w każdej chwili: '}
              <button type="button" className="link legal__button" onClick={openConsentSettings}>
                otwórz ustawienia cookies
              </button>
              {'. Sam wybór zapamiętujemy w pamięci przeglądarki, żeby nie pytać przy każdej wizycie. Po zgodzie na statystykę zapisujemy tam też źródło wizyty do zamknięcia karty.'}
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

        <p className="note">Ostatnia aktualizacja: 30 listopada 2026 r.</p>
      </div>
    </section>
  </>
);

export default PrivacyPage;
