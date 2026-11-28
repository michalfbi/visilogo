import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const NotFound = () => (
  <section className="section">
    <Seo title="404: nie ma takiej strony | VisiLogo" description="Ten adres nie istnieje albo został przeniesiony." path="/404" noindex />
    <div className="container empty">
      <h1>Nie ma takiej strony</h1>
      <p className="ink-2">Adres mógł się zmienić. Poniżej najkrótsza droga do tego, czego szukasz.</p>
      <div className="actions">
        <Link to="/" className="btn btn--primary">
          Strona główna
        </Link>
        <Link to="/cennik" className="btn">
          Cennik
        </Link>
        <a href={PHONE_HREF} className="btn">
          {`Zadzwoń: ${PHONE_DISPLAY}`}
        </a>
      </div>
    </div>
  </section>
);

export default NotFound;
