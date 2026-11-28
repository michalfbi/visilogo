import React from 'react';
import { Link } from 'react-router-dom';

/* The short information clause shown under every form that collects contact data. */
const PrivacyNote = ({ purpose = 'aby odpowiedzieć na zapytanie' }) => (
  <p className="note">
    {`Administratorem danych jest VisiLogo (Michał Pakuła, Kielce). Używamy ich, ${purpose}. Szczegóły: `}
    <Link className="link" to="/polityka-prywatnosci">
      polityka prywatności
    </Link>
  </p>
);

export default PrivacyNote;
