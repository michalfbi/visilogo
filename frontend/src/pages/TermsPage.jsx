import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PageHead } from '../components/studio/ui';
import { PHONE_DISPLAY } from '../lib/site';

/*
 * Terms of the free audit and tools (required by art. 8 of the Polish e-services act).
 * Outline from W5 (w5-prawo-i-pomiar.md, section 2.1); W5 owns the wording and fills in
 * the postal address once Michał gives it. Until then the address sentence is left out.
 */
const PATH = '/regulamin';
const POSTAL_ADDRESS = ''; // e.g. 'ul. Przykładowa 1, 25-001 Kielce' – from Michał, via W5
const PROVIDER = `Usługodawcą jest Michał Pakuła, działający pod nazwą VisiLogo${POSTAL_ADDRESS ? `, ${POSTAL_ADDRESS}` : ''}, tel. ${PHONE_DISPLAY}.`;

const TermsPage = () => (
  <>
    <Seo title="Regulamin audytu strony i narzędzi | VisiLogo" description="Zasady korzystania z bezpłatnego audytu strony i darmowych narzędzi na visilogo.com." path={PATH} />
    <PageHead crumbs={[{ label: 'Regulamin' }]} title="Regulamin audytu strony i darmowych narzędzi" lead="Krótko: audyt i narzędzia są bezpłatne, raport ma charakter informacyjny, a dane chronimy zgodnie z polityką prywatności." wide />

    <section className="section section--s" aria-label="Treść regulaminu">
      <div className="container legal">
        <h2>1. Usługodawca</h2>
        <p>{PROVIDER}</p>

        <h2>2. Usługi</h2>
        <p>Na visilogo.com udostępniamy bezpłatnie: audyt strony internetowej, test szybkości strony, generator kodów QR, skaner linków, szpiega reklam i bazę promptów.</p>

        <h2>3. Wymagania techniczne</h2>
        <p>Do korzystania z usług wystarczy przeglądarka internetowa z włączoną obsługą JavaScript. Do otrzymania raportu z audytu potrzebny jest adres e-mail.</p>

        <h2>4. Zasady korzystania</h2>
        <p>Nie wolno wprowadzać treści bezprawnych. Audyt możesz zamówić dla strony, do której masz prawo, albo dla strony publicznie dostępnej. Z jednego połączenia można zamówić do 3 audytów dziennie; chronimy usługi przed nadużyciami i automatami.</p>

        <h2>5. Raport z audytu</h2>
        <p>Raport przygotowuje automat z pomocą sztucznej inteligencji, na podstawie pomiaru Google PageSpeed i kodu strony głównej. Ma charakter informacyjny, może zawierać błędy, nie jest dla Ciebie wiążący i nie jest ofertą w rozumieniu Kodeksu cywilnego. Ceny pakietów w raporcie pochodzą z cennika na visilogo.com.</p>

        <h2>6. Zawarcie i rozwiązanie umowy</h2>
        <p>Umowa o świadczenie usługi audytu zostaje zawarta z chwilą wysłania formularza i rozwiązuje się po udostępnieniu raportu. Zgoda na informacje marketingowe jest osobna i dobrowolna.</p>

        <h2>7. Reklamacje</h2>
        <p>Reklamacje przyjmujemy przez formularz kontaktowy na stronie głównej. Odpowiadamy w ciągu 14 dni.</p>

        <h2>8. Dane osobowe</h2>
        <p>
          {'Zasady przetwarzania danych opisuje '}
          <Link className="link" to="/polityka-prywatnosci">
            polityka prywatności
          </Link>
          .
        </p>
      </div>
    </section>
  </>
);

export default TermsPage;
