import React, { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { planSets, singleJobs } from '../data/offer';
import { nb } from '../lib/typo';

export const PricingCard = ({ plan, headingLevel = 3 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const shown = 5;
  const visibleFeatures = isExpanded ? plan.features : plan.features.slice(0, shown);
  const hiddenCount = plan.features.length - shown;
  const H = `h${headingLevel}`;

  return (
    <article className={`plan${plan.highlight ? ' plan--lead' : ''}`} aria-labelledby={`plan-${plan.id}`}>
      <div className="plan__top">
        {plan.highlight && <span className="plan__tag">Najczęściej wybierany</span>}
        <H id={`plan-${plan.id}`} className="plan__name">{plan.name}</H>
        <p>{nb(plan.desc)}</p>
      </div>

      <div className="plan__price">
        <span className="figure">
          <small className="plan__from">od</small>
          {plan.price}
          <small>{`${plan.unit || 'zł'} netto`}</small>
        </span>
        {plan.range && <span className="label">{nb(plan.range)}</span>}
      </div>

      <dl className="plan__meta">
        {plan.meta.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <ul id={`features-${plan.id}`}>
        {visibleFeatures.map((feature) => (
          <li key={feature}>
            <Check size={16} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="plan__foot">
        {hiddenCount > 0 && (
          <button
            type="button"
            className="plan__more"
            aria-expanded={isExpanded}
            aria-controls={`features-${plan.id}`}
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            {isExpanded ? 'Pokaż mniej' : `Pokaż pełny zakres (+${hiddenCount})`}
          </button>
        )}
        <Link to={`/zamowienie/${plan.id}`} className={`btn btn--block${plan.highlight ? ' btn--primary' : ''}`}>
          Wycena indywidualna w 24 h
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <span className="note plan__note">Bez zobowiązań. Dokładną cenę dostajesz przed startem.</span>
      </div>
    </article>
  );
};

export const Terms = ({ terms }) => (
  <ul className="pricing__terms" aria-label="Warunki współpracy">
    {terms.map((term) => (
      <li key={term}>
        <Check size={16} aria-hidden="true" />
        <span>{term}</span>
      </li>
    ))}
  </ul>
);

/* One set of three plans with its terms: used on the service pages and on /cennik. */
export const PlanSet = ({ set, headingLevel = 3 }) => (
  <>
    <div className="plans">
      {set.plans.map((plan) => (
        <PricingCard key={plan.id} plan={plan} headingLevel={headingLevel} />
      ))}
    </div>
    <Terms terms={set.terms} />
  </>
);

/* Single jobs and add-ons as two price lists. */
export const JobLists = ({ only }) => (
  <div className="joblists">
    {singleJobs
      .filter((group) => !only || group.category === only)
      .map((group) => (
        <div key={group.category} className="alacarte__col">
          <h3 className="joblists__h">{group.category}</h3>
          <dl>
            {group.items.map((item) => (
              <div key={item.name}>
                <dt>
                  {item.name}
                  <small>{item.desc}</small>
                </dt>
                <dd>{/^od\s/.test(item.price) ? item.price : `od ${item.price}`}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
  </div>
);

/* Homepage pricing: the three sets behind a switcher, single jobs folded below. */
const Pricing = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const set = planSets[active];

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + planSets.length) % planSets.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="pricing" className="section" aria-labelledby="pricing-title">
      <div className="container">
        <div className="head">
          <h2 id="pricing-title">{nb('Ceny podajemy od razu')}</h2>
          <p className="lead">{nb('Jasny zakres, termin i cena netto. Bez „wyceny indywidualnej” tam, gdzie da się podać kwotę.')}</p>
        </div>

        <div className="pricing__bar">
          <div className="seg" role="tablist" aria-label="Rodzaj usługi" onKeyDown={onKeyDown}>
            {planSets.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`pricing-tab-${s.id}`}
                aria-selected={active === i}
                aria-controls="pricing-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <p className="pricing__intro">{nb(set.description)}</p>
        </div>

        <div id="pricing-panel" role="tabpanel" aria-labelledby={`pricing-tab-${set.id}`}>
          <h3 className="visually-hidden">{set.title}</h3>
          <PlanSet set={set} headingLevel={4} />
        </div>

        <details className="alacarte">
          <summary>
            <span className="alacarte__title">Pojedyncze naprawy i dodatki do strony</span>
            <span className="index__sign" aria-hidden="true" />
          </summary>
          <p className="ink-2 alacarte__lead">{nb('Gdy nie potrzebujesz całego pakietu. Ceny „od”, netto, doliczamy 23% VAT. Dokładną kwotę podajemy w wycenie.')}</p>
          <JobLists />
        </details>

        <div className="close-row">
          <h3>Nie wiesz, który pakiet wybrać?</h3>
          <p>{nb('Opisz w dwóch zdaniach, co masz i czego potrzebujesz. Dobierzemy zakres i w ciągu 24 godzin podamy dokładną cenę.')}</p>
          <a href="#contact" className="btn btn--primary">
            Wycena indywidualna w 24 h
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
