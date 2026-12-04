import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AUDIT_PATH } from '../data/audit';
import { nb } from '../lib/typo';
import Art from './Art';

/* Home page band that leads to the free audit. */
const AuditTeaser = () => (
  <section className="section section--s audit-teaser" aria-labelledby="audit-teaser-title">
    <div className="container audit-teaser__grid">
      <Art name="question" />
      <div>
        <p className="label">Darmowe narzędzie</p>
        <h2 id="audit-teaser-title">{nb('Audyt strony w 60 sekund')}</h2>
        <p className="lead">{nb('Wpisz adres swojej strony. Po minucie zobaczysz 3 rzeczy, które najbardziej kosztują Cię klientów, ile godzin zajmie ich poprawa i ile to kosztuje.')}</p>
      </div>
      <Link to={AUDIT_PATH} className="btn btn--primary">
        Sprawdź swoją stronę
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default AuditTeaser;
