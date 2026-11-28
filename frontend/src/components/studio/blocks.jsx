import React from 'react';
import { Check, X } from 'lucide-react';
import { nb } from '../../lib/typo';
import { SERVED_TOWNS } from '../../lib/region';

/* Blocks shared by the service pages. */

/* Problems on the left, the answer on the right. */
export const Ledger = ({ problemsTitle, problems, solutionsTitle, solutions, label }) => (
  <section className="section section--s" aria-label={label}>
    <div className="container ledger">
      <div className="ledger__col">
        <h2 className="ledger__h">{nb(problemsTitle)}</h2>
        <ul className="ledger__list ledger__list--problems">
          {problems.map((item) => (
            <li key={item}>
              <X size={18} aria-hidden="true" />
              <span>{nb(item)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="ledger__col ledger__col--answer">
        <h2 className="ledger__h">{nb(solutionsTitle)}</h2>
        <ul className="ledger__list">
          {solutions.map((item) => (
            <li key={item}>
              <Check size={18} aria-hidden="true" />
              <span>{nb(item)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* A grid of short cards: icon, title, two lines. */
export const CardGrid = ({ items }) => (
  <ul className="local-grid">
    {items.map(({ icon: Icon, title, text }) => (
      <li key={title} className="local-card">
        <span className="local-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.75} />
        </span>
        <h3>{nb(title)}</h3>
        <p>{nb(text)}</p>
      </li>
    ))}
  </ul>
);

/* Numbered steps on a band. */
export const StepsBand = ({ id, title, lead, steps, note }) => (
  <section className="section section--band" aria-labelledby={id}>
    <div className="container">
      <div className="head">
        <h2 id={id}>{nb(title)}</h2>
        {lead && <p className="lead">{nb(lead)}</p>}
      </div>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{nb(step.title)}</h3>
            <p>{nb(step.desc)}</p>
          </li>
        ))}
      </ol>
      {note && (
        <div className="section-foot">
          <span className="label">{note}</span>
        </div>
      )}
    </div>
  </section>
);

/* The towns served, as one plain sentence for people and for search. */
export const Towns = ({ lead }) => (
  <p className="towns ink-2">
    {nb(`${lead} ${SERVED_TOWNS.map(([, gen]) => gen).join(', ')} oraz mniejszych miejscowości województwa świętokrzyskiego.`)}
  </p>
);
