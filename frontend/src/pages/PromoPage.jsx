import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Loader2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ConsentCheckbox from '../components/ConsentCheckbox';
import FAQ from '../components/FAQ';
import PrivacyNote from '../components/PrivacyNote';
import { Head, PageHead } from '../components/studio/ui';
import { StepsBand } from '../components/studio/blocks';
import { promoSite, sitePlans } from '../data/offer';
import { works } from '../data/works';
import { sourceLabel } from '../lib/attribution';
import { sendLead } from '../lib/leads';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';

/*
 * "Strona za 999 zł": the post-Christmas promotion (terms confirmed by Michał, 27.12.2026).
 * Links in replies to public requests, videos and posts lead here. The scope is the regular
 * "Wizytówka" plan plus the domain and hosting for a year, so the comparison with its price is fair.
 * After promoSite.endsAt the page says the promotion is over and hides the form by itself.
 * Kept out of the sitemap and the menu (noindex): it lives for a few weeks only.
 */
export const PROMO_PATH = '/strona-za-999';
const DESCRIPTION = `Strona wizytówka dla firmy za ${promoSite.price} zł netto z domeną .pl i hostingiem na pierwszy rok. Gotowa w 7–10 dni roboczych, zdalnie w całej Polsce. Zamówienia do ${promoSite.endsLabel}.`;

const regular = sitePlans.find((plan) => plan.id === 'strona-wizytowka');

const steps = [
  { title: 'Zgłoszenie', desc: 'Piszesz, czym zajmuje się firma. Zajmuje to minutę.' },
  { title: 'Rozmowa', desc: 'W 1 dzień roboczy odpowiadamy i potwierdzamy zakres na piśmie.' },
  { title: 'Projekt', desc: 'Oglądasz pierwszy ekran i go akceptujesz. Potem budujemy resztę.' },
  { title: 'Start', desc: 'Podpinamy domenę. Całość trwa 7–10 dni roboczych od otrzymania materiałów.' },
];

const faqs = [
  {
    question: 'Czy 999 zł to cała kwota?',
    answer: `Tak, za opisany zakres płacisz raz ${promoSite.price} zł netto, czyli ${promoSite.gross} zł brutto. Połowę na start, połowę po odbiorze strony.`,
  },
  {
    question: 'Ile zapłacę po roku?',
    answer: 'Odnowienie domeny i hosting opłacasz wtedy bezpośrednio u dostawcy, zwykle 200–400 zł rocznie. Opieka nad stroną jest dobrowolna.',
  },
  {
    question: 'Do kogo należy strona i domena?',
    answer: 'Do Ciebie. Domenę rejestrujemy na Twoje dane, a po zapłacie przekazujemy pełny dostęp do strony.',
  },
  {
    question: 'Czego nie ma w tej cenie?',
    answer: 'Sklepu, rezerwacji online, dodatkowych podstron i pisania tekstów od zera. Jeśli czegoś z tej listy potrzebujesz, podamy osobną cenę, zanim zaczniemy.',
  },
];

const PromoForm = () => {
  const [status, setStatus] = useState('idle');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const { isBot } = useSpamGuard();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (isBot(form)) {
      setStatus('success');
      return;
    }

    const name = form.name.value.trim();
    const about = form.about.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();

    if (!name || !about || (!phone && !email)) {
      setStatus('invalid');
      return;
    }

    setStatus('loading');
    try {
      await sendLead({
        form_type: 'Promocja strona 999 zł',
        form_location: 'Strona za 999 zł',
        name,
        phone,
        email,
        need: 'Nowa strona: promocja 999 zł',
        message: `Promocja: strona za ${promoSite.price} zł netto\nFirma: ${about}`,
        marketing_consent: marketingConsent,
        track_extra: { pakiet: 'Promocja 999' },
      });
      // A Telegram alarm for Michał (netlify/functions/lead-ping.mjs). Fire and forget: the inquiry is already sent.
      fetch('/api/zgloszenie-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'strona-999', about, name, phone, email, source: sourceLabel() }),
        keepalive: true,
      }).catch(() => {});
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const busy = status === 'loading';

  if (status === 'success') {
    return (
      <div className="contact__done" role="status">
        <h3>Zgłoszenie przyjęte</h3>
        <p className="ink-2">{nb('W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić zakres strony. Jeśli wolisz porozmawiać od razu, zadzwoń.')}</p>
        <a href={PHONE_HREF} className="btn btn--primary">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-lg)' }}>
      {status === 'invalid' && (
        <p className="alert" role="alert">
          Podaj imię, czym zajmuje się firma, oraz telefon albo e-mail, żebyśmy mogli odpowiedzieć.
        </p>
      )}
      {status === 'error' && (
        <p className="alert" role="alert">
          {`Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}
        </p>
      )}

      <div className="field">
        <label htmlFor="promo-name">Imię *</label>
        <input id="promo-name" className="input" type="text" name="name" autoComplete="name" required placeholder="np. Anna" disabled={busy} />
      </div>

      <div className="field">
        <label htmlFor="promo-about">Czym zajmuje się firma? *</label>
        <textarea id="promo-about" className="input" name="about" rows={3} required placeholder="np. Salon fryzjerski w Radomiu, potrzebuję strony z cennikiem i zdjęciami." disabled={busy} />
      </div>

      <div className="contact__pair">
        <div className="field">
          <label htmlFor="promo-email">E-mail</label>
          <input id="promo-email" className="input" type="email" name="email" autoComplete="email" inputMode="email" placeholder="kontakt@twojafirma.pl" disabled={busy} />
        </div>
        <div className="field">
          <label htmlFor="promo-phone">Telefon</label>
          <input id="promo-phone" className="input" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="np. 500 600 700" disabled={busy} />
        </div>
      </div>
      <p className="note">Wystarczy jedno z dwóch: e-mail albo telefon.</p>

      <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <ConsentCheckbox marketingConsent={marketingConsent} setMarketingConsent={setMarketingConsent} disabled={busy} />

      <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
        <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
          {busy ? (
            <>
              <Loader2 className="spin" size={18} aria-hidden="true" /> Wysyłanie
            </>
          ) : (
            'Zapytaj o stronę za 999 zł'
          )}
        </button>
        <PrivacyNote purpose="aby odpowiedzieć na zgłoszenie" />
      </div>
    </form>
  );
};

const PromoPage = () => {
  // Decided in the browser: the prerendered HTML is always the active version.
  const [ended, setEnded] = useState(false);
  useEffect(() => setEnded(Date.now() >= new Date(promoSite.endsAt).getTime()), []);

  const seo = <Seo title="Strona dla firmy za 999 zł netto z domeną | VisiLogo" description={DESCRIPTION} path={PROMO_PATH} noindex />;

  if (ended) {
    return (
      <>
        {seo}
        <PageHead
          crumbs={[{ label: 'Strona za 999 zł' }]}
          art="new"
          title="Ta promocja już się skończyła"
          lead={`Zamówienia za ${promoSite.price} zł przyjmowaliśmy do ${promoSite.endsLabel}. Stronę wizytówkę robimy dalej, od ${regular.price} zł netto.`}
          wide
        >
          <div className="actions">
            <Link to="/strony-internetowe" className="btn btn--primary">
              Zobacz pakiety stron
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </PageHead>
      </>
    );
  }

  return (
    <>
      {seo}

      <PageHead
        crumbs={[{ label: 'Strona za 999 zł' }]}
        art="new"
        title="Strona dla Twojej firmy z domeną za 999 zł"
        lead={`Gotowa wizytówka w 7–10 dni roboczych: projekt, uruchomienie, domena .pl i hosting na pierwszy rok w jednej cenie. Zamówienia przyjmujemy do ${promoSite.endsLabel}.`}
        wide
        aside={
          <div className="price-tag">
            <span className="label">Płatne raz</span>
            <span className="figure">
              {promoSite.price}
              <small>zł netto</small>
            </span>
            <span className="label">{`${promoSite.gross} zł brutto`}</span>
            <span className="label">{`Zwykła cena: od ${regular.price} zł netto, bez domeny i hostingu`}</span>
          </div>
        }
      >
        <div className="actions">
          <a href="#zgloszenie" className="btn btn--primary">
            Zapytaj o stronę
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href={PHONE_HREF} className="btn">
            <Phone size={18} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </PageHead>

      <section className="section section--s" aria-labelledby="promo-scope-title">
        <div className="container ledger">
          <div className="ledger__col ledger__col--answer">
            <h2 id="promo-scope-title" className="ledger__h">Co jest w cenie</h2>
            <ul className="ledger__list">
              {promoSite.features.map((feature) => (
                <li key={feature}>
                  <Check size={18} aria-hidden="true" />
                  <span>{nb(feature)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ledger__col">
            <h2 className="ledger__h">Dobrze wiedzieć</h2>
            <ul className="ledger__list">
              {promoSite.facts.map(([term, value]) => (
                <li key={term}>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    <strong>{`${term}: `}</strong>
                    {nb(value)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--s" aria-labelledby="promo-works-title">
        <div className="container">
          <Head id="promo-works-title" title="Strony, które zrobiliśmy" lead="Każdą można otworzyć i sprawdzić na telefonie. To większe strony niż wizytówka z promocji." />
          <ul className="recent__grid">
            {works.map((work) => (
              <li key={work.id}>
                <Link to={`/realizacje#${work.id}`} className="recent__card">
                  <span className="recent__shot">
                    <img src={work.thumb.src} width={work.thumb.width} height={work.thumb.height} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="recent__text">
                    <span className="recent__tag">{work.own ? `${work.tag}, projekt własny` : work.tag}</span>
                    <strong>{`${work.name} (${work.domain})`}</strong>
                    <span className="recent__more">
                      Zobacz realizację
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="zgloszenie" className="section section--l" aria-labelledby="promo-form-title">
        <div className="container contact">
          <div className="contact__text">
            <h2 id="promo-form-title">{nb('Zapytaj o stronę za 999 zł')}</h2>
            <p className="lead">{nb('Napisz, czym zajmuje się firma. Odpowiemy, czy ta wizytówka Ci wystarczy. Zapytanie do niczego nie zobowiązuje.')}</p>
            <a href={PHONE_HREF} className="contact__phone">
              <Phone size={22} aria-hidden="true" />
              <span>
                <span className="label">Wolisz rozmowę? Zadzwoń</span>
                <strong className="figure">{PHONE_DISPLAY}</strong>
              </span>
            </a>
          </div>
          <div className="contact__form">
            <PromoForm />
          </div>
        </div>
      </section>

      <StepsBand id="promo-steps-title" title="Jak to działa" lead="Zakres i cenę masz na piśmie, zanim zapłacisz." steps={steps} />

      <FAQ faqs={faqs} contactHref="#zgloszenie" title="Pytania o promocję" intro="Cena, koszty po roku i to, do kogo należy strona." />
    </>
  );
};

export default PromoPage;
