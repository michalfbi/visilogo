import React from 'react';
import Seo from '../components/Seo';
import { PageHead } from '../components/studio/ui';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const PATH = '/polityka-prywatnosci';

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
      lead="Krótko: zbieramy tylko to, co wpiszesz w formularz, żeby oddzwonić i przygotować wycenę. Strona nie używa narzędzi śledzących ani reklamowych plików cookies. Posty z Facebooka wczytują się dopiero po Twoim kliknięciu."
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
          <li>Dane techniczne: adres IP i podstawowe informacje o przeglądarce zapisywane w dziennikach serwera przez dostawcę hostingu.</li>
        </ul>

        <h2>3. Po co i na jakiej podstawie</h2>
        <ul>
          <li>Odpowiedź na zapytanie, wycena i przygotowanie umowy: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na żądanie osoby, której dane dotyczą).</li>
          <li>Realizacja umowy i rozliczenia: art. 6 ust. 1 lit. b i c RODO.</li>
          <li>Informacje o ofercie: art. 6 ust. 1 lit. a RODO, wyłącznie gdy zaznaczysz dobrowolną zgodę. Zgodę możesz cofnąć w każdej chwili, bez wpływu na obsługę zapytania.</li>
          <li>Wczytanie postów z Facebooka: art. 6 ust. 1 lit. a RODO, czyli Twoja zgoda wyrażona kliknięciem przycisku „Pokaż najnowsze posty”.</li>
          <li>Bezpieczeństwo strony i ochrona przed spamem: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
        </ul>

        <h2>4. Komu przekazujemy dane</h2>
        <p>Dane trafiają wyłącznie do dostawców, bez których strona i obsługa zapytań nie działają:</p>
        <ul>
          <li>dostawca hostingu strony (Netlify),</li>
          <li>narzędzie do automatyzacji, które przekazuje nam treść formularzy (Make, serwery w Unii Europejskiej),</li>
          <li>Meta Platforms Ireland Ltd. (Facebook), wyłącznie gdy klikniesz „Pokaż najnowsze posty” w sekcji o Facebooku,</li>
          <li>Google (pomiar szybkości w teście strony) oraz serwis generujący kody QR, tylko w zakresie danych wpisanych w dane narzędzie.</li>
        </ul>
        <p>
          Część dostawców może przetwarzać dane poza Europejskim Obszarem Gospodarczym. Odbywa się to na podstawie mechanizmów przewidzianych w RODO,
          na przykład standardowych klauzul umownych. Nie sprzedajemy danych i nie udostępniamy ich w celach reklamowych.
        </p>

        <h2>5. Jak długo przechowujemy dane</h2>
        <ul>
          <li>Zapytania, które nie zakończyły się współpracą: do 12 miesięcy od ostatniego kontaktu.</li>
          <li>Dane klientów: przez czas trwania umowy, a potem tak długo, jak wymagają tego przepisy podatkowe i rachunkowe.</li>
          <li>Dane przetwarzane na podstawie zgody: do jej cofnięcia.</li>
        </ul>

        <h2>6. Twoje prawa</h2>
        <p>
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz wniesienia sprzeciwu.
          Zgodę marketingową możesz cofnąć w każdej chwili. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2,
          00-193 Warszawa).
        </p>

        <h2>7. Pliki cookies i pamięć przeglądarki</h2>
        <p>
          Strona nie używa narzędzi analitycznych ani reklamowych plików cookies. Baza promptów zapisuje dane firmy, które w niej wpiszesz,
          wyłącznie w pamięci Twojej przeglądarki, żeby nie trzeba było podawać ich ponownie. Możesz je usunąć, czyszcząc dane strony w przeglądarce.
        </p>
        <p>
          Sekcja „Obserwuj nas na Facebooku” pokazuje najpierw kopię posta zapisaną na naszym serwerze. Dopiero gdy klikniesz „Pokaż najnowsze posty”,
          przeglądarka połączy się z serwerami Facebooka. Meta otrzyma wtedy Twój adres IP i może zapisać własne pliki cookies na zasadach opisanych
          w swojej polityce prywatności. Twój wybór zapamiętujemy w pamięci przeglądarki, żeby przy kolejnej wizycie posty wczytały się same.
          Wyłączysz to przyciskiem „Ukryj posty”.
        </p>

        <h2>8. Dobrowolność</h2>
        <p>
          Podanie danych jest dobrowolne, ale bez numeru telefonu nie będziemy mogli oddzwonić w sprawie zapytania. Nie podejmujemy decyzji w sposób
          zautomatyzowany i nie profilujemy.
        </p>

        <p className="note">Ostatnia aktualizacja: 29 listopada 2026 r.</p>
      </div>
    </section>
  </>
);

export default PrivacyPage;
