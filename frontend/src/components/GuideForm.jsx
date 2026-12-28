import React, { useState } from 'react';
import { ArrowRight, Loader2, Phone } from 'lucide-react';
import { sourceLabel } from '../lib/attribution';
import { sendLead } from '../lib/leads';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';
import ConsentCheckbox from './ConsentCheckbox';
import PrivacyNote from './PrivacyNote';

/*
 * The short form under every guide and on /en. It sits on the page itself, so the inquiry names the guide that
 * brought it (form_location) and the visit's source is not lost on the way to the home page form.
 * English version: no marketing consent, because its approved wording exists only in Polish.
 */
const TEXT = {
  pl: {
    website: 'Adres strony',
    websiteHint: 'np. twojafirma.pl',
    message: 'Co się dzieje?',
    messageHint: 'np. Od wczoraj zamiast strony widać komunikat o błędzie.',
    name: 'Imię',
    contact: 'Telefon albo e-mail',
    contactHint: 'np. 500 600 700',
    send: 'Wyślij do bezpłatnego sprawdzenia',
    sending: 'Wysyłanie',
    invalid: 'Podaj imię, opis sprawy oraz poprawny telefon albo e-mail, żebyśmy mogli odpowiedzieć.',
    error: `Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`,
    doneTitle: 'Wiadomość wysłana',
    done: 'Sprawdzimy stronę i odpowiemy w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, zadzwoń od razu.',
  },
  en: {
    website: 'Website address',
    websiteHint: 'e.g. yourcompany.com',
    message: 'What is going on?',
    messageHint: 'e.g. Since yesterday the site shows an error message instead of the home page.',
    name: 'Name',
    contact: 'Email',
    contactHint: 'you@yourcompany.com',
    send: 'Send for a free check',
    sending: 'Sending',
    invalid: 'Please add your name, a short description and a valid email address so that we can reply.',
    error: 'The message could not be sent. Please try again or write to kontakt@visilogo.com.',
    doneTitle: 'Message sent',
    done: 'We will look at the site and reply by email within one business day.',
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isPhone = (value) => value.replace(/\D/g, '').length >= 9;

const GuideForm = ({ id = 'zgloszenie', title, text, need, location, labels, lang = 'pl' }) => {
  // `labels` lets a guide ask its own question, e.g. about a new site instead of a broken one.
  const t = { ...TEXT[lang], ...labels };
  const fix = lang === 'pl' ? nb : (value) => value;
  const [status, setStatus] = useState('idle');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const { isBot } = useSpamGuard();
  const busy = status === 'loading';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (isBot(form)) {
      setStatus('success');
      return;
    }
    const website = form.website.value.trim();
    const note = form.message.value.trim();
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    const email = EMAIL.test(contact) ? contact : '';
    const phone = !email && lang === 'pl' && isPhone(contact) ? contact : '';
    if (!name || !note || (!email && !phone)) {
      setStatus('invalid');
      return;
    }

    setStatus('loading');
    try {
      await sendLead({
        form_type: lang === 'en' ? 'Poradnik (EN)' : 'Poradnik',
        form_location: location,
        name,
        phone,
        email,
        need,
        website,
        message: [`Potrzeba: ${need}`, `Formularz: ${location}`, website && `Strona: ${website}`, note].filter(Boolean).join('\n'),
        marketing_consent: marketingConsent,
      });
      // A Telegram alarm for Michał. Fire and forget: the inquiry is already sent.
      fetch('/api/zgloszenie-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'poradnik', lang, about: note, website, place: location, name, phone, email, source: sourceLabel() }),
        keepalive: true,
      }).catch(() => {});
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id={id} className="section section--s" aria-labelledby={`${id}-title`}>
      <div className="container split">
        <div className="split__text">
          <h2 id={`${id}-title`}>{fix(title)}</h2>
          <p className="lead">{fix(text)}</p>
          {lang === 'pl' && (
            <p>
              <a href={PHONE_HREF} className="btn">
                <Phone size={18} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </p>
          )}
        </div>
        <div className="contact__form guide-form">
          {status === 'success' ? (
            <div className="contact__done" role="status">
              <h3>{t.doneTitle}</h3>
              <p className="ink-2">{fix(t.done)}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-lg)' }}>
              {(status === 'invalid' || status === 'error') && (
                <p className="alert" role="alert">
                  {t[status]}
                </p>
              )}
              <div className="field">
                <label htmlFor={`${id}-website`}>{t.website}</label>
                <input id={`${id}-website`} className="input" type="text" name="website" autoComplete="url" inputMode="url" placeholder={t.websiteHint} disabled={busy} />
              </div>
              <div className="field">
                <label htmlFor={`${id}-message`}>{`${t.message} *`}</label>
                <textarea id={`${id}-message`} className="input" name="message" rows={3} required placeholder={t.messageHint} disabled={busy} />
              </div>
              <div className="contact__pair">
                <div className="field">
                  <label htmlFor={`${id}-name`}>{`${t.name} *`}</label>
                  <input id={`${id}-name`} className="input" type="text" name="name" autoComplete="name" required disabled={busy} />
                </div>
                <div className="field">
                  <label htmlFor={`${id}-contact`}>{`${t.contact} *`}</label>
                  <input id={`${id}-contact`} className="input" type="text" name="contact" autoComplete="email" required placeholder={t.contactHint} disabled={busy} />
                </div>
              </div>
              <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {lang === 'pl' && <ConsentCheckbox marketingConsent={marketingConsent} setMarketingConsent={setMarketingConsent} disabled={busy} />}
              <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
                  {busy ? <Loader2 className="spin" size={18} aria-hidden="true" /> : null}
                  {busy ? t.sending : t.send}
                  {!busy && <ArrowRight size={18} aria-hidden="true" />}
                </button>
                <PrivacyNote lang={lang} purpose="aby sprawdzić stronę i odpowiedzieć na zapytanie" />
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default GuideForm;
