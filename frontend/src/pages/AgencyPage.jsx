import React, { useState } from 'react';
import { ArrowRight, Check, Loader2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ConsentCheckbox from '../components/ConsentCheckbox';
import FAQ from '../components/FAQ';
import PrivacyNote from '../components/PrivacyNote';
import { Head, PageHead } from '../components/studio/ui';
import { StepsBand } from '../components/studio/blocks';
import { works } from '../data/works';
import { sourceLabel } from '../lib/attribution';
import { sendLead } from '../lib/leads';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';

/*
 * "Dla agencji": white-label website work for marketing agencies (decided 28.12.2026).
 * Agencies that find us write here instead of us writing to them (no cold e-mails).
 * No prices on the page: Michał sends the agency rates in the reply.
 * Scope: sites coded from scratch or on WordPress, plus WordPress fixes (Michał, 2.01.2027).
 */
export const AGENCY_PATH = '/dla-agencji';
const DESCRIPTION = 'Strony internetowe pod marką Twojej agencji: wizytówki i landingi z Waszego projektu, poprawki i przyspieszanie stron. Stała cena i termin przed startem, zdalnie w całej Polsce.';

const offer = [
  'Strony wizytówki i landing page z Waszego projektu (Figma, makieta albo szkic)',
  'Poprawki i przyspieszanie istniejących stron',
  'Stała opieka techniczna nad stronami Waszych klientów',
  'Praca na godziny przy stałej współpracy',
];

const rules = [
  ['Marka', 'pracuję pod Waszą marką, bez podpisu w stopce'],
  ['Klient', 'nie kontaktuję się z Waszym klientem bez Waszej zgody'],
  ['Cena', 'stała cena i termin na piśmie przed startem'],
  ['Odbiór', 'po oddaniu krótki opis zmian, który możecie przekazać klientowi'],
  ['Technologia', 'strony pisane od zera albo na WordPressie, szybkie na telefonie; naprawiam też istniejące strony WordPress'],
];

const steps = [
  { title: 'Wiadomość', desc: 'Piszecie, jakich stron najczęściej Wam brakuje.' },
  { title: 'Stawki', desc: 'W 1 dzień roboczy odsyłam stawki dla agencji.' },
  { title: 'Test', desc: 'Jedno małe zlecenie, żebyście zobaczyli, jak pracuję.' },
  { title: 'Współpraca', desc: 'Kolejne zlecenia według ustalonych stawek.' },
];

const faqs = [
  {
    question: 'Ile to kosztuje?',
    answer: 'Agencje mają osobne, niższe stawki niż klienci końcowi. Wysyłam je w odpowiedzi na wiadomość, razem z terminami.',
  },
  {
    question: 'Czy robicie strony na WordPressie?',
    answer: 'Tak. Robię strony od zera albo na WordPressie, zależnie od tego, czego potrzebuje Wasz klient, i naprawiam też istniejące strony WordPress: błędy, wtyczki, szybkość.',
  },
  {
    question: 'Kto rozmawia z klientem?',
    answer: 'Wy. Ja pracuję w tle i kontaktuję się z klientem tylko wtedy, gdy o to poprosicie.',
  },
];

const AgencyForm = () => {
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
        form_type: 'Współpraca z agencją',
        form_location: 'Dla agencji',
        name,
        phone,
        email,
        need: 'Agencja: strony pod jej marką',
        message: `Agencja: ${about}`,
        marketing_consent: marketingConsent,
        track_extra: { pakiet: 'Agencja' },
      });
      fetch('/api/zgloszenie-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'agencja', about, name, phone, email, source: sourceLabel() }),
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
        <h3>Wiadomość dotarła</h3>
        <p className="ink-2">{nb('W ciągu 1 dnia roboczego odeślę stawki dla agencji. Jeśli wolisz porozmawiać od razu, zadzwoń.')}</p>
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
          Podaj imię, kilka słów o agencji oraz telefon albo e-mail, żebym mógł odpowiedzieć.
        </p>
      )}
      {status === 'error' && (
        <p className="alert" role="alert">
          {`Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}
        </p>
      )}

      <div className="field">
        <label htmlFor="agency-name">Imię *</label>
        <input id="agency-name" className="input" type="text" name="name" autoComplete="name" required placeholder="np. Kasia" disabled={busy} />
      </div>

      <div className="field">
        <label htmlFor="agency-about">Agencja i czego potrzebujecie *</label>
        <textarea id="agency-about" className="input" name="about" rows={3} required placeholder="np. Agencja z Poznania, 2–3 landingi miesięcznie z naszych projektów w Figmie." disabled={busy} />
      </div>

      <div className="contact__pair">
        <div className="field">
          <label htmlFor="agency-email">E-mail</label>
          <input id="agency-email" className="input" type="email" name="email" autoComplete="email" inputMode="email" placeholder="kontakt@agencja.pl" disabled={busy} />
        </div>
        <div className="field">
          <label htmlFor="agency-phone">Telefon</label>
          <input id="agency-phone" className="input" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="np. 500 600 700" disabled={busy} />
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
            'Poproś o stawki dla agencji'
          )}
        </button>
        <PrivacyNote purpose="aby odpowiedzieć na wiadomość" />
      </div>
    </form>
  );
};

const AgencyPage = () => (
  <>
    <Seo title="Strony internetowe dla agencji marketingowych (white label) | VisiLogo" description={DESCRIPTION} path={AGENCY_PATH} />

    <PageHead
      crumbs={[{ label: 'Dla agencji' }]}
      art="new"
      title="Strony dla klientów Twojej agencji, pod Waszą marką"
      lead="Brakuje Wam rąk do stron? Robię wizytówki i landingi z Waszego projektu, poprawiam i przyspieszam strony. Cena i termin są ustalone przed startem."
      wide
    >
      <div className="actions">
        <a href="#zgloszenie" className="btn btn--primary">
          Poproś o stawki
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </PageHead>

    <section className="section section--s" aria-labelledby="agency-scope-title">
      <div className="container ledger">
        <div className="ledger__col ledger__col--answer">
          <h2 id="agency-scope-title" className="ledger__h">Co mogę dla Was robić</h2>
          <ul className="ledger__list">
            {offer.map((item) => (
              <li key={item}>
                <Check size={18} aria-hidden="true" />
                <span>{nb(item)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="ledger__col">
          <h2 className="ledger__h">Zasady współpracy</h2>
          <ul className="ledger__list">
            {rules.map(([term, value]) => (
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

    <section className="section section--s" aria-labelledby="agency-works-title">
      <div className="container">
        <Head id="agency-works-title" title="Strony, które zrobiłem" lead="Każdą można otworzyć i sprawdzić na telefonie." />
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

    <section id="zgloszenie" className="section section--l" aria-labelledby="agency-form-title">
      <div className="container contact">
        <div className="contact__text">
          <h2 id="agency-form-title">{nb('Poproś o stawki dla agencji')}</h2>
          <p className="lead">{nb('Napisz, jakich stron najczęściej Wam brakuje. Odeślę stawki i terminy. Wiadomość do niczego nie zobowiązuje.')}</p>
          <a href={PHONE_HREF} className="contact__phone">
            <Phone size={22} aria-hidden="true" />
            <span>
              <span className="label">Wolisz rozmowę? Zadzwoń</span>
              <strong className="figure">{PHONE_DISPLAY}</strong>
            </span>
          </a>
        </div>
        <div className="contact__form">
          <AgencyForm />
        </div>
      </div>
    </section>

    <StepsBand id="agency-steps-title" title="Jak zaczynamy" lead="Najpierw małe zlecenie testowe, potem stała współpraca." steps={steps} />

    <FAQ faqs={faqs} contactHref="#zgloszenie" title="Pytania agencji" intro="Ceny, technologia i kontakt z klientem." />
  </>
);

export default AgencyPage;
