import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Loader2, Phone, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ConsentCheckbox from '../components/ConsentCheckbox';
import PrivacyNote from '../components/PrivacyNote';
import { Head, PageHead } from '../components/studio/ui';
import { StepsBand } from '../components/studio/blocks';
import { rescuePlans } from '../data/offer';
import { works } from '../data/works';
import { sourceLabel } from '../lib/attribution';
import { sendLead } from '../lib/leads';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';

/*
 * "Pogotowie stron": the landing page for the Google Ads search campaign (people typing
 * "strona nie działa", "naprawa strony wordpress" and the like). Everything happens on this page:
 * three fixed tiers, a short form and the phone number, so an ad click never lands on a page
 * whose form sits somewhere else. Kept out of the sitemap and the menu (noindex) while the
 * test runs, so it does not compete with /naprawa-stron-internetowych in search results.
 */
const PATH = '/pogotowie-stron';
const DESCRIPTION =
  'Strona nie działa, pokazuje błąd albo została zhakowana? Pogotowie stron VisiLogo: cena przed startem, naprawa w 24–72 h, zdalnie w całej Polsce. Jeśli usterka nie zniknie, oddajemy pieniądze.';

const SYMPTOMS = [
  'Strona nie działa albo pokazuje biały ekran',
  'Błąd po aktualizacji WordPressa lub wtyczki',
  'Formularz kontaktowy nie wysyła wiadomości',
  'Wirus, obce reklamy albo przekierowania',
  'Strona bardzo wolno się ładuje',
  'Źle wygląda na telefonie',
  'Brak dostępu do panelu lub hostingu',
  'Coś innego',
];

const steps = [
  { title: 'Zgłoszenie', desc: 'Podajesz adres strony i co się dzieje. Zajmuje to minutę.' },
  { title: 'Cena w 2 godziny robocze', desc: 'Sprawdzamy stronę i dzwonimy z przyczyną, ceną i terminem.' },
  { title: 'Naprawa w 24–72 h', desc: 'Kopia zapasowa, naprawa, test na telefonie i komputerze.' },
  { title: 'Gwarancja', desc: 'Jeśli usterka nie zniknie, oddajemy pieniądze. Przez 30 dni poprawki bez dopłaty.' },
];

const RescueForm = ({ tier, setTier }) => {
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

    const website = form.website.value.trim();
    const symptom = form.symptom.value;
    const note = form.message.value.trim();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();

    if (!website || !name || (!phone && !email)) {
      setStatus('invalid');
      return;
    }

    setStatus('loading');
    const message = [`Pogotowie stron: ${tier}`, `Problem: ${symptom}`, `Strona: ${website}`, note].filter(Boolean).join('\n');

    try {
      await sendLead({
        form_type: 'Pogotowie stron',
        form_location: 'Pogotowie stron (reklama Google)',
        name,
        phone,
        email,
        need: `Naprawa strony: ${tier}`,
        website,
        message,
        marketing_consent: marketingConsent,
        track_extra: { pakiet: tier },
      });
      // A Telegram alarm for Michał (netlify/functions/lead-ping.mjs). Fire and forget: the inquiry is already sent.
      fetch('/api/zgloszenie-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website, symptom, tier, name, phone, email, source: sourceLabel() }),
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
        <p className="ink-2">{nb('Sprawdzamy stronę. W ciągu 2 godzin roboczych zadzwonimy albo napiszemy z przyczyną i ceną. Jeśli strona leży i każda godzina się liczy, zadzwoń od razu.')}</p>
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
          Podaj adres strony, imię oraz telefon albo e-mail, żebyśmy mogli odpowiedzieć.
        </p>
      )}
      {status === 'error' && (
        <p className="alert" role="alert">
          {`Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}
        </p>
      )}

      <div className="field">
        <label htmlFor="rescue-website">Adres strony *</label>
        <input id="rescue-website" className="input" type="text" name="website" autoComplete="url" inputMode="url" required placeholder="np. twojafirma.pl" disabled={busy} />
      </div>

      <div className="contact__pair">
        <div className="field">
          <label htmlFor="rescue-symptom">Co się dzieje?</label>
          <select id="rescue-symptom" className="input" name="symptom" defaultValue={SYMPTOMS[0]} disabled={busy}>
            {SYMPTOMS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="rescue-tier">Pakiet</label>
          <select id="rescue-tier" className="input" name="tier" value={tier} onChange={(e) => setTier(e.target.value)} disabled={busy}>
            {rescuePlans.map((plan) => (
              <option key={plan.id} value={plan.name}>{`${plan.name} (od ${plan.price} zł)`}</option>
            ))}
            <option value="Nie wiem, doradźcie">Nie wiem, doradźcie</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="rescue-message">Kilka słów o problemie (opcjonalnie)</label>
        <textarea id="rescue-message" className="input" name="message" rows={3} placeholder="np. Od wczoraj po wejściu na stronę widać tylko biały ekran." disabled={busy} />
      </div>

      <div className="contact__pair">
        <div className="field">
          <label htmlFor="rescue-name">Imię *</label>
          <input id="rescue-name" className="input" type="text" name="name" autoComplete="name" required placeholder="np. Jan" disabled={busy} />
        </div>
        <div className="field">
          <label htmlFor="rescue-phone">Telefon</label>
          <input id="rescue-phone" className="input" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="np. 500 600 700" disabled={busy} />
        </div>
      </div>

      <div className="field">
        <label htmlFor="rescue-email">E-mail (jeśli wolisz odpowiedź na piśmie)</label>
        <input id="rescue-email" className="input" type="email" name="email" autoComplete="email" inputMode="email" placeholder="kontakt@twojafirma.pl" disabled={busy} />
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
            'Wyślij zgłoszenie, oddzwonimy z ceną'
          )}
        </button>
        <PrivacyNote purpose="aby sprawdzić stronę i odpowiedzieć na zgłoszenie" />
      </div>
    </form>
  );
};

const RescuePage = () => {
  const [tier, setTier] = useState(rescuePlans[1].name);

  const pick = (name) => {
    setTier(name);
    document.getElementById('zgloszenie')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo title="Strona nie działa? Pogotowie stron w 24–72 h | VisiLogo" description={DESCRIPTION} path={PATH} noindex />

      <PageHead
        crumbs={[{ label: 'Pogotowie stron' }]}
        art="repair"
        title="Strona nie działa? Naprawimy ją w 24–72 godziny"
        lead="Biały ekran, błąd po aktualizacji, wirus albo formularz, który nic nie wysyła. Podaj adres strony, a w 2 godziny robocze dostaniesz przyczynę i cenę. Zdalnie w całej Polsce, WordPress i inne systemy."
        wide
        aside={
          <div className="price-tag">
            <span className="label">Naprawa od</span>
            <span className="figure">
              199
              <small>zł netto</small>
            </span>
            <span className="label">Usterka nie zniknie? Oddajemy pieniądze</span>
          </div>
        }
      >
        <div className="actions">
          <a href="#zgloszenie" className="btn btn--primary">
            Zgłoś awarię
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href={PHONE_HREF} className="btn">
            <Phone size={18} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </PageHead>

      <section id="pakiety" className="section section--s" aria-labelledby="rescue-plans-title">
        <div className="container">
          <Head id="rescue-plans-title" title="Trzy pakiety, cena przed startem" lead="Pakiet dobieramy po sprawdzeniu strony. Niczego nie zmieniamy bez Twojej zgody na cenę." />
          <div className="plans">
            {rescuePlans.map((plan) => (
              <article key={plan.id} className={`plan${plan.highlight ? ' plan--lead' : ''}`} aria-labelledby={`plan-${plan.id}`}>
                <div className="plan__top">
                  {plan.highlight && <span className="plan__tag">Najczęściej wybierany</span>}
                  <h3 id={`plan-${plan.id}`} className="plan__name">{plan.name}</h3>
                  <p>{nb(plan.desc)}</p>
                </div>
                <div className="plan__price">
                  <span className="figure">
                    <small className="plan__from">od</small>
                    {plan.price}
                    <small>zł netto</small>
                  </span>
                  <span className="label">{nb(plan.range)}</span>
                </div>
                <dl className="plan__meta">
                  {plan.meta.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="plan__foot">
                  <button type="button" className={`btn btn--block${plan.highlight ? ' btn--primary' : ''}`} onClick={() => pick(plan.name)}>
                    {`Zgłoś: ${plan.name}`}
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Proof that can be checked: finished sites from data/works.js and the public Google rating. No quotes or numbers of our own. */}
      <section id="realizacje" className="section section--s" aria-labelledby="rescue-proof-title">
        <div className="container">
          <Head id="rescue-proof-title" title="Sprawdź, kto naprawi Twoją stronę" lead="Strony, które zrobiliśmy i które działają, oraz opinie klientów w Google. Wszystko da się otworzyć i sprawdzić samemu." />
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
          <div className="section-foot">
            <a href={GOOGLE_PROFILE_URL} className="btn" target="_blank" rel="noopener noreferrer">
              <Star size={18} aria-hidden="true" />
              {`${GOOGLE_RATING.value} w Google, ${GOOGLE_RATING.count} opinii: przeczytaj je`}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="zgloszenie" className="section section--l" aria-labelledby="rescue-form-title">
        <div className="container contact">
          <div className="contact__text">
            <h2 id="rescue-form-title">{nb('Zgłoś awarię strony')}</h2>
            <p className="lead">{nb('Wystarczy adres strony i kontakt. Hasła do panelu nie wpisuj tutaj: o dostęp poprosimy bezpiecznie, dopiero gdy zgodzisz się na cenę.')}</p>
            <a href={PHONE_HREF} className="contact__phone">
              <Phone size={22} aria-hidden="true" />
              <span>
                <span className="label">Pilne? Zadzwoń</span>
                <strong className="figure">{PHONE_DISPLAY}</strong>
              </span>
            </a>
            <dl className="facts">
              <div>
                <dt>Odpowiedź</dt>
                <dd>w 2 godziny robocze (pon.–pt. 8–18)</dd>
              </div>
              <div>
                <dt>Naprawa</dt>
                <dd>24–72 h od zgody na cenę</dd>
              </div>
              <div>
                <dt>Gwarancja</dt>
                <dd>usterka nie zniknie = zwrot pieniędzy, 30 dni poprawek bez dopłaty</dd>
              </div>
            </dl>
          </div>
          <div className="contact__form">
            <RescueForm tier={tier} setTier={setTier} />
          </div>
        </div>
      </section>

      <StepsBand id="rescue-steps-title" title="Jak to działa" lead="Cenę znasz, zanim cokolwiek zmienimy. Płacisz za naprawę, nie za szukanie przyczyny." steps={steps} />
    </>
  );
};

export default RescuePage;
