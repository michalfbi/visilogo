import React, { useState } from 'react';
import { Loader2, Phone } from 'lucide-react';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { sendLead } from '../lib/leads';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import ConsentCheckbox from './ConsentCheckbox';
import PrivacyNote from './PrivacyNote';
import { nb } from '../lib/typo';
import Art from './Art';

const NEEDS = ['Nowa strona', 'Naprawa strony', 'Odświeżenie strony', 'Opieka nad stroną', 'Jeszcze nie wiem'];

/* Home page by default. A service page passes its own heading and the need to preselect. */
const Contact = ({
  title = 'Zadzwoń albo zostaw kontakt',
  lead = 'Oddzwonimy w ciągu jednego dnia roboczego i powiemy wprost, co warto zrobić i ile to kosztuje. Wolisz rozmowę twarzą w twarz? Przyjedziemy do Twojej firmy w dowolnym miejscu w świętokrzyskim.',
  defaultNeed = NEEDS[0],
  formType = 'Główny Formularz Kontaktowy',
  formLocation = 'Sekcja kontakt',
} = {}) => {
  const [status, setStatus] = useState('idle');
  const { isBot } = useSpamGuard();
  const [marketingConsent, setMarketingConsent] = useState(false);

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
    const need = form.need.value;
    const website = form.website.value.trim();
    const note = form.message.value.trim();

    // A phone number or an e-mail is enough: a required phone field loses people who prefer to write.
    if (!name || (!phone && !email)) {
      setStatus('invalid');
      return;
    }

    setStatus('loading');

    // The extra answers are folded into the message too, so they show up wherever the message is read.
    const message = [`Potrzeba: ${need}`, website && `Obecna strona: ${website}`, note].filter(Boolean).join('\n');

    try {
      await sendLead({
        form_type: formType,
        form_location: formLocation,
        name,
        phone,
        email,
        need,
        website,
        message,
        marketing_consent: marketingConsent,
      });
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const busy = status === 'loading';

  return (
    <section id="contact" className="section section--l" aria-labelledby="contact-title">
      <div className="container contact">
        <div className="contact__text">
          <h2 id="contact-title">{nb(title)}</h2>
          <p className="lead">{nb(lead)}</p>
          <a href={PHONE_HREF} className="contact__phone">
            <Phone size={22} aria-hidden="true" />
            <span>
              <span className="label">Telefon</span>
              <strong className="figure">{PHONE_DISPLAY}</strong>
            </span>
          </a>
          <dl className="facts">
            <div>
              <dt>Wycena</dt>
              <dd>bezpłatna, z ceną i terminem na piśmie</dd>
            </div>
            <div>
              <dt>Diagnoza</dt>
              <dd>sprawdzamy stronę, zanim podamy cenę naprawy</dd>
            </div>
            <div>
              <dt>Na żywo</dt>
              <dd>w Kielcach albo u Ciebie, pierwsze spotkanie bezpłatne</dd>
            </div>
          </dl>
          <Art name="send" />
        </div>

        <div className="contact__form">
          {status === 'success' ? (
            <div className="contact__done" role="status">
              <h3>Wiadomość wysłana</h3>
              <p className="ink-2">{nb('Dziękujemy. Odezwiemy się w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, zadzwoń od razu.')}</p>
              <a href={PHONE_HREF} className="btn btn--primary">
                <Phone size={18} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-lg)' }}>
              {status === 'invalid' && (
                <p className="alert" role="alert">
                  Podaj imię oraz telefon albo e-mail, żebyśmy mogli się odezwać.
                </p>
              )}
              {status === 'error' && (
                <p className="alert" role="alert">
                  {`Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}
                </p>
              )}

              <div className="contact__pair">
                <div className="field">
                  <label htmlFor="contact-name">Imię *</label>
                  <input id="contact-name" className="input" type="text" name="name" autoComplete="name" required placeholder="np. Jan" disabled={busy} />
                </div>
                <div className="field">
                  <label htmlFor="contact-phone">Telefon</label>
                  <input id="contact-phone" className="input" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="np. 500 600 700" disabled={busy} />
                </div>
              </div>

              <div className="contact__pair">
                <div className="field">
                  <label htmlFor="contact-need">Czego potrzebujesz?</label>
                  <select id="contact-need" className="input" name="need" defaultValue={NEEDS.includes(defaultNeed) ? defaultNeed : NEEDS[0]} disabled={busy}>
                    {NEEDS.map((need) => (
                      <option key={need}>{need}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="contact-email">E-mail</label>
                  <input id="contact-email" className="input" type="email" name="email" autoComplete="email" inputMode="email" placeholder="kontakt@twojafirma.pl" disabled={busy} />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-website">Adres obecnej strony (jeśli masz)</label>
                <input id="contact-website" className="input" type="text" name="website" autoComplete="url" inputMode="url" placeholder="np. twojafirma.pl" disabled={busy} />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Kilka słów o sprawie (opcjonalnie)</label>
                <textarea
                  id="contact-message"
                  className="input"
                  name="message"
                  rows={4}
                  placeholder="np. Prowadzę gabinet w Kielcach, potrzebuję strony z cennikiem i zapisami. Albo: strona nie wysyła formularzy."
                  disabled={busy}
                />
              </div>

              <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <ConsentCheckbox marketingConsent={marketingConsent} setMarketingConsent={setMarketingConsent} disabled={busy} />

              <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 className="spin" size={18} aria-hidden="true" /> Wysyłanie
                    </>
                  ) : (
                    'Wyślij i poproś o kontakt'
                  )}
                </button>
                <PrivacyNote />
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
