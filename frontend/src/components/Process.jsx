import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeProcess } from '../data/offer';
import { nb } from '../lib/typo';

const Process = () => (
  <section id="process" className="section section--band" aria-labelledby="process-title">
    <div className="container">
      <div className="head">
        <h2 id="process-title">{nb('Od rozmowy do działającej strony')}</h2>
        <p className="lead">{nb('Cztery etapy w stałej kolejności. Na każdym widzisz postęp i to Ty podejmujesz decyzje.')}</p>
      </div>

      <ol className="steps">
        {homeProcess.map((step) => (
          <li key={step.title}>
            <h3>{nb(step.title)}</h3>
            <p>{nb(step.desc)}</p>
          </li>
        ))}
      </ol>

      <div className="section-foot">
        <Link to="/proces" className="btn">
          Zobacz cały proces
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <span className="label">Wizytówka: 7–10 dni roboczych. Strona firmowa: 2–3 tygodnie.</span>
      </div>
    </div>
  </section>
);

export default Process;
