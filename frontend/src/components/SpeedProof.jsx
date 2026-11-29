import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { nb } from '../lib/typo';
import { PAGESPEED } from '../lib/site';

/*
 * The proof a web studio can show without borrowing anyone's logo: its own site,
 * measured by Google. Sits on the dark band and leads to the free speed test.
 */
const SpeedProof = ({
  title = 'Nie wiesz, czy Twoja strona wymaga naprawy?',
  text = 'Sprawdź ją w darmowym teście szybkości. Wynik pochodzi z narzędzia Google, dostajesz go od razu i nie musisz podawać e-maila. Możesz też porównać się z konkurentem z tej samej ulicy.',
}) => (
  <section id="test" className="section section--ink" aria-labelledby="proof-title">
    <div className="container report">
      <div className="report__text">
        <h2 id="proof-title">{nb(title)}</h2>
        <p className="lead">{nb(text)}</p>
        <div className="actions">
          <Link to="/pojedynek" className="btn btn--primary">
            Sprawdź swoją stronę
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/#contact" className="btn">
            Zamów bezpłatną diagnozę
          </Link>
        </div>
      </div>

      <div className="report__card scores">
        <h3>{nb('Ta strona w teście Google')}</h3>
        <ul className="scores__list">
          {PAGESPEED.scores.map(([label, value]) => (
            <li key={label} style={{ '--v': value }}>
              <span className="scores__value figure">{value}</span>
              <span className="scores__label">{label}</span>
            </li>
          ))}
        </ul>
        <p className="note">
          {nb(`PageSpeed Insights, wersja na telefon, skala 0–100. Pomiar z ${PAGESPEED.asOf}. `)}
          <a className="link" href={PAGESPEED.url} target="_blank" rel="noopener noreferrer">
            Sprawdź sam
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default SpeedProof;
