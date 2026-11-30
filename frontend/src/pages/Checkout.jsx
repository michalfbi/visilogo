import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, Loader2, Phone } from 'lucide-react';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { sendLead } from '../lib/leads';
import { trackViewPlan } from '../lib/tracking';
import { allPlans } from '../data/offer';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import Seo from '../components/Seo';
import PrivacyNote from '../components/PrivacyNote';
import { PageHead } from '../components/studio/ui';
import { nb } from '../lib/typo';

const trustPoints = [
  { title: 'Zakres na piśmie', desc: 'Przed startem dostajesz listę tego, co wchodzi w cenę.' },
  { title: 'Bez zobowiązań', desc: 'Zapytanie niczego nie zamawia. Decydujesz po rozmowie.' },
  { title: 'Jedna osoba do kontaktu', desc: 'Od wyceny do uruchomienia rozmawiasz z tą samą osobą.' },
];

const Checkout = () => {
  const { planId } = useParams();
  const plan = allPlans.find((item) => item.id === planId);

  const [status, setStatus] = useState('idle');
  const { isBot } = useSpamGuard();
  const planName = plan?.name;

  useEffect(() => {
    if (planName) trackViewPlan(planName);
  }, [planName]);

  if (!plan) {
    return <Navigate to="/cennik" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (isBot(form)) {
      setStatus('success');
      return;
    }

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const website = form.website.value.trim();
    const note = form.message.value.trim();

    if (!name || !phone) {
      setStatus('invalid');
      return;
    }

    setStatus('loading');

    try {
      await sendLead({
        form_type: 'Zapytanie o pakiet',
        form_location: 'Strona pakietu',
        pakiet: plan.name,
        cena: plan.price,
        name,
        phone,
        email,
        website,
        message: [`Pakiet: ${plan.name}`, website && `Obecna strona: ${website}`, note].filter(Boolean).join('\n'),
        marketing_consent: false,
      });
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const busy = status === 'loading';
  const priceLabel = `${plan.fixed ? '' : 'od '}${plan.price} ${plan.unit || 'zł'} netto`;

  return (
    <>
      <Seo
        title={`${plan.name}: ${priceLabel} | VisiLogo`}
        description={`${plan.desc} Zapytaj o pakiet ${plan.name}: oddzwonimy w ciągu jednego dnia roboczego, potwierdzimy zakres i cenę.`}
        path={`/zamowienie/${plan.id}`}
        noindex
      />

      <PageHead
        crumbs={[{ label: 'Cennik', to: '/cennik' }, { label: plan.name }]}
        title={plan.name}
        lead={plan.desc}
        aside={
          <div className="price-tag">
            <span className="label">{plan.fixed ? 'Cena' : 'Cena od'}</span>
            <span className="figure">
              {plan.price}
              <small>{`${plan.unit || 'zł'} netto`}</small>
            </span>
            {plan.range && <span className="label">{nb(plan.range)}</span>}
          </div>
        }
      />

      <section className="section section--s" aria-label="Zakres i zapytanie">
        <div className="container checkout">
          <div className="checkout__info">
            <section aria-labelledby="scope-title">
              <h2 id="scope-title" className="checkout__h">Co wchodzi w cenę</h2>
              <ul className="ticks ticks--cols">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <dl className="plan__meta checkout__meta">
                {plan.meta.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="plan-steps-title">
              <h2 id="plan-steps-title" className="checkout__h">Jak to przebiega</h2>
              <ol className="steps steps--compact">
                {plan.steps.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </li>
                ))}
              </ol>
            </section>

            <dl className="facts facts--loose">
              {trustPoints.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{nb(item.desc)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="contact__form checkout__form">
            {status === 'success' ? (
              <div className="contact__done" role="status">
                <h2 className="checkout__h">Zapytanie wysłane</h2>
                <p className="ink-2">Oddzwonimy w ciągu jednego dnia roboczego.</p>
                <Link to="/" className="btn">
                  Wróć na stronę główną
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-lg)' }}>
                <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
                  <h2 className="checkout__h">Zapytaj o ten pakiet</h2>
                  <p className="ink-2">
                    {nb('Zostaw kontakt. Oddzwonimy, potwierdzimy zakres i podamy dokładną cenę. Niczego nie zamawiasz.')}
                  </p>
                </div>
                {status === 'invalid' && (
                  <p className="alert" role="alert">
                    Podaj imię lub nazwę firmy i numer telefonu.
                  </p>
                )}
                {status === 'error' && (
                  <p className="alert" role="alert">
                    {`Nie udało się wysłać zapytania. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}
                  </p>
                )}
                <div className="field">
                  <label htmlFor="co-name">Imię lub nazwa firmy *</label>
                  <input id="co-name" className="input" type="text" name="name" autoComplete="name" required disabled={busy} />
                </div>
                <div className="contact__pair">
                  <div className="field">
                    <label htmlFor="co-phone">Telefon *</label>
                    <input id="co-phone" className="input" type="tel" name="phone" autoComplete="tel" inputMode="tel" required disabled={busy} />
                  </div>
                  <div className="field">
                    <label htmlFor="co-email">E-mail (opcjonalnie)</label>
                    <input id="co-email" className="input" type="email" name="email" autoComplete="email" inputMode="email" disabled={busy} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="co-website">Adres obecnej strony (jeśli masz)</label>
                  <input id="co-website" className="input" type="text" name="website" autoComplete="url" inputMode="url" placeholder="np. twojafirma.pl" disabled={busy} />
                </div>
                <div className="field">
                  <label htmlFor="co-msg">Kilka słów o sprawie (opcjonalnie)</label>
                  <textarea id="co-msg" className="input" name="message" rows={4} disabled={busy} />
                </div>
                <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 className="spin" size={18} aria-hidden="true" /> Wysyłanie
                    </>
                  ) : (
                    'Wyślij zapytanie'
                  )}
                </button>
                <a href={PHONE_HREF} className="link checkout__call">
                  <Phone size={16} aria-hidden="true" />
                  <span>{`Wolisz zadzwonić? ${PHONE_DISPLAY}`}</span>
                </a>
                <PrivacyNote />
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Checkout;
