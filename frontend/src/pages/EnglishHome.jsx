import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import GuideForm from '../components/GuideForm';
import Seo from '../components/Seo';
import { StepsBand } from '../components/studio/blocks';
import { repairPlans, sitePlans, carePlans } from '../data/offer';
import { SITE_URL } from '../lib/site';
import { GuideList } from './EnglishGuides';

/*
 * /en: what VisiLogo does for clients outside Poland. A short page on purpose: repairs first,
 * Polish-language websites second. Prices come from data/offer.js, so they always match the Polish pages.
 */
const PATH = '/en';
const DESCRIPTION =
  'Website repair by email, from Poland: errors, forms that do not send, hacked or lost sites. Free check, price before we start. We also build Polish-language websites.';

const price = (plans, id) => plans.find((plan) => plan.id === id).price.replace(/\s/g, ',');

const REPAIRS = [
  {
    name: 'Small fix',
    price: price(repairPlans, 'szybka-naprawa'),
    text: 'One thing stopped working, the rest of the site is fine.',
    items: ['A contact form that does not send', 'A broken element or an error on one page', 'The "Not secure" warning (SSL certificate)'],
  },
  {
    name: 'Repair',
    price: price(repairPlans, 'naprawa-i-przyspieszenie'),
    text: 'The whole site misbehaves or several things are wrong.',
    items: ['Critical error or white screen after a WordPress update', 'Up to 5 faults at once', 'Slow loading and layout problems on phones'],
  },
  {
    name: 'Rescue',
    price: price(repairPlans, 'ratunek-strony'),
    text: 'The site is down, hacked or has to be moved.',
    items: ['Malware, spam pages and redirects removed', 'Access to the site and hosting recovered', 'A dead site moved to new hosting'],
  },
];

const steps = [
  { title: 'You describe it', desc: 'The address of the site and what is going on. No technical terms needed.' },
  { title: 'We check it', desc: 'Free of charge. You get the cause, a price and a deadline by email, usually within one business day.' },
  { title: 'You decide', desc: 'Nothing on your site changes until you accept the price.' },
  { title: 'We fix and report', desc: 'Backup first, then the repair, a test on phone and desktop, and a short note on what we changed.' },
];

const EnglishHome = () => (
  <>
    <Seo
      lang="en"
      title="Website repair, done remotely from Poland | VisiLogo"
      description={DESCRIPTION}
      path={PATH}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Website repair',
        description: DESCRIPTION,
        url: `${SITE_URL}${PATH}`,
        provider: { '@id': `${SITE_URL}/#firma` },
        availableLanguage: ['en', 'pl'],
      }}
    />

    <header className="page-head proof">
      <div className="container">
        <div className="page-head__grid">
          <div className="page-head__text">
            <h1 className="page-head__h1--wide">Your website is broken. We find out why, free of charge.</h1>
            <p className="lead">
              VisiLogo is a small web studio in Kielce, Poland. We repair websites remotely and tell you the price before we touch anything. You deal with us in writing, in English.
            </p>
            <div className="actions">
              <a href="#contact" className="btn btn--primary">
                Describe the problem
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section id="repairs" className="section section--s" aria-labelledby="en-repairs">
      <div className="container">
        <div className="head">
          <h2 id="en-repairs">What a repair costs</h2>
          <p className="lead">Prices are in Polish zloty, net of VAT. The final price depends on what we find and is agreed before we start.</p>
        </div>
        <div className="plans">
          {REPAIRS.map((plan) => (
            <article key={plan.name} className="plan" aria-label={plan.name}>
              <div className="plan__top">
                <h3 className="plan__name">{plan.name}</h3>
                <p>{plan.text}</p>
              </div>
              <div className="plan__price">
                <span className="figure">
                  <small className="plan__from">from</small>
                  {plan.price}
                  <small>PLN net</small>
                </span>
              </div>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <StepsBand id="en-steps" title="How it works" lead="If a fault we repaired comes back within 30 days, we fix it again at no extra cost." steps={steps} />

    <section id="polish-websites" className="section section--s" aria-labelledby="en-polish">
      <div className="container split">
        <div className="split__text">
          <h2 id="en-polish">Selling to customers in Poland?</h2>
          <p className="lead">We also build websites in Polish for companies based elsewhere, and look after them once they are live.</p>
          <p>
            <Link className="link" to="/realizacje" hrefLang="pl">
              See sites we have built (in Polish)
            </Link>
          </p>
        </div>
        <dl className="rows-list split__rows">
          <div>
            <dt>Written in Polish</dt>
            <dd>Wording a Polish customer would expect, not a word-for-word translation. You approve everything with an English version next to it.</dd>
          </div>
          <div>
            <dt>Set up for Poland</dt>
            <dd>A .pl domain in your company’s name, prices in PLN, and pages built around what people in Poland search for.</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{`One-page site from PLN ${price(sitePlans, 'strona-wizytowka')} net, up to 6 pages from PLN ${price(sitePlans, 'strona-firmowa')} net. Monthly care from PLN ${price(carePlans, 'opieka')} net.`}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="guides" className="section section--s" aria-labelledby="en-guides">
      <div className="container">
        <div className="head">
          <h2 id="en-guides">Try it yourself first</h2>
          <p className="lead">Some of these faults you can fix without us.</p>
        </div>
        <GuideList />
      </div>
    </section>

    <GuideForm
      id="contact"
      lang="en"
      title="Describe the problem"
      text="We check the site free of charge and reply by email within one business day with the cause and a price. Please do not send passwords."
      need="Website repair or Polish website (EN)"
      location="English page /en"
    />
  </>
);

export default EnglishHome;
