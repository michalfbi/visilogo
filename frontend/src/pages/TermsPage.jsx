import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PageHead } from '../components/studio/ui';
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, OWNER_NAME, PHONE_DISPLAY, POSTAL_ADDRESS } from '../lib/site';

const PATH = '/regulamin';

// Required by the Polish act on providing services by electronic means (art. 8):
// the free audit and the free tools are such services. Whole sentences are built as strings,
// as in PrivacyPage, so the prerendered HTML hydrates cleanly.
const PROVIDER = `Usługi świadczy ${OWNER_NAME}, prowadzący działalność pod nazwą VisiLogo, adres do korespondencji: ${POSTAL_ADDRESS}, telefon ${PHONE_DISPLAY}, e-mail ${CONTACT_EMAIL} (dalej: VisiLogo).`;

const TermsPage = () => (
  <>
    <Seo
      title="Regulamin bezpłatnego audytu i narzędzi | VisiLogo"
      description="Zasady korzystania z bezpłatnego audytu strony i darmowych narzędzi na visilogo.com."
      path={PATH}
    />

    <PageHead
      crumbs={[{ label: 'Regulamin' }]}
      title="Regulamin bezpłatnego audytu i narzędzi"
      lead="Krótko: audyt i narzędzia są bezpłatne, raport ma charakter informacyjny, a zgoda na wiadomości marketingowe jest osobna i dobrowolna."
      wide
    />

    <section className="section section--s" aria-label="Treść regulaminu">
      <div className="container legal">
        <h2>1. Usługodawca</h2>
        <p>{PROVIDER}</p>

        <h2>2. Jakie usługi obejmuje regulamin</h2>
        <ul>
          <li>Bezpłatny audyt strony internetowej z raportem wysyłanym e-mailem.</li>
          <li>Test szybkości strony.</li>
          <li>Darmowe narzędzia: generator kodów QR, skaner linków, szpieg reklam i baza promptów.</li>
        </ul>
        <p>Regulamin nie dotyczy płatnych usług VisiLogo. Ich zakres, cenę i termin ustalamy osobno przed rozpoczęciem pracy.</p>

        <h2>3. Wymagania techniczne</h2>
        <p>Wystarczy aktualna przeglądarka internetowa z włączoną obsługą JavaScript, a do otrzymania raportu z audytu także działający adres e-mail.</p>

        <h2>4. Zawarcie i zakończenie umowy</h2>
        <ul>
          <li>Umowa o bezpłatny audyt zostaje zawarta z chwilą wysłania formularza audytu i kończy się z chwilą wysłania raportu.</li>
          <li>Umowa o korzystanie z darmowego narzędzia zostaje zawarta z chwilą rozpoczęcia korzystania z niego i kończy się po opuszczeniu strony narzędzia.</li>
          <li>Możesz zrezygnować w każdej chwili, przestając korzystać z usługi albo pisząc na adres z punktu 1.</li>
          <li>Zgoda na wiadomości marketingowe nie jest warunkiem skorzystania z audytu ani narzędzi.</li>
        </ul>

        <h2>5. Raport z audytu</h2>
        <ul>
          <li>Raport przygotowuje automat z pomocą sztucznej inteligencji na podstawie publicznie dostępnej wersji strony i pomiaru Google PageSpeed Insights.</li>
          <li>Raport ma charakter informacyjny. Może zawierać błędy lub nieścisłości i nie jest ofertą w rozumieniu Kodeksu cywilnego. Szacunek czasu i proponowany pakiet są orientacyjne.</li>
          <li>Wpisuj adresy stron, do których masz prawo, albo stron publicznie dostępnych. Nie podawaj haseł ani danych dostępowych.</li>
        </ul>

        <h2>6. Zasady korzystania</h2>
        <ul>
          <li>Zakazane jest dostarczanie treści o charakterze bezprawnym oraz używanie usług w sposób, który zakłóca ich działanie, w tym automatyczne masowe wysyłanie formularzy.</li>
          <li>Aby chronić usługi przed nadużyciami, możemy ograniczyć liczbę audytów z jednego adresu (zwykle do 3 dziennie) i odmówić wykonania audytu przy podejrzeniu nadużycia.</li>
        </ul>

        <h2>7. Reklamacje</h2>
        <p>
          {'Reklamację możesz złożyć e-mailem na adres '}
          <a className="link" href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
          {' albo listownie na adres z punktu 1. Opisz, czego dotyczy. Odpowiemy w ciągu 14 dni.'}
        </p>

        <h2>8. Dane osobowe</h2>
        <p>
          {'Zasady przetwarzania danych opisuje '}
          <Link className="link" to="/polityka-prywatnosci">polityka prywatności</Link>.
        </p>

        <h2>9. Postanowienia końcowe</h2>
        <p>Regulamin jest dostępny bezpłatnie na tej stronie, można go zapisać i wydrukować. O zmianach regulaminu informujemy na tej stronie. Zmiana nie dotyczy audytów zamówionych wcześniej.</p>

        <p className="note">Wersja regulamin-v1. Obowiązuje od 4 grudnia 2026 r.</p>
      </div>
    </section>
  </>
);

export default TermsPage;
