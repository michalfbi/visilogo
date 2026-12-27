import React from 'react';
import { Link } from 'react-router-dom';

/* The short information clause shown under every form that collects contact data. */
const PrivacyNote = ({ purpose = 'aby odpowiedzieć na zapytanie', lang = 'pl' }) =>
  lang === 'en' ? (
    <p className="note">
      {'Your data is controlled by VisiLogo (Michał Pakuła, Kielce, Poland) and used only to answer your enquiry. You can ask to see, correct or delete it at any time. Details: '}
      <Link className="link" to="/polityka-prywatnosci" hrefLang="pl">
        privacy policy (in Polish)
      </Link>
    </p>
  ) : (
    <p className="note">
      {`Administratorem danych jest VisiLogo (Michał Pakuła, Kielce). Używamy ich, ${purpose}. Szczegóły: `}
      <Link className="link" to="/polityka-prywatnosci">
        polityka prywatności
      </Link>
    </p>
  );

export default PrivacyNote;
