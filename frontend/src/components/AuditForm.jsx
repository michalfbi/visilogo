import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { HONEYPOT_NAME } from '../lib/spamGuard';
import { attributionFields } from '../lib/attribution';
import { trackTool } from '../lib/tracking';
import { AUDIT_MARKETING_TEXT, REPORT_PATH } from '../data/audit';
import { PHONE_DISPLAY } from '../lib/site';

/*
 * The audit form. Sends to /api/audyt, then waits for the report (about a minute)
 * and opens it. If the wait runs long, the visitor is told the report will come by e-mail.
 * Used on /audyt-strony, the industry pages, and anywhere else that needs it.
 */
const STEPS = [
  ['Otwieramy stronę jak telefon klienta', 0],
  ['Mierzymy szybkość w Google PageSpeed', 6],
  ['Oglądamy pierwszy ekran', 30],
  ['Sprawdzamy kontakt i podstawy Google', 45],
  ['Liczymy godziny i dobieramy pakiet', 60],
];
const POLL_MS = 3000;
const GIVE_UP_MS = 150000;

const newEventId = () => {
  try {
    return window.crypto.randomUUID();
  } catch (error) {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
};

const AuditForm = ({ industry = '', idPrefix = 'audit' }) => {
  const navigate = useNavigate();
  const openedAt = useRef(Date.now());
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [marketing, setMarketing] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [auditId, setAuditId] = useState('');
  const [competitorOpen, setCompetitorOpen] = useState(false);

  // While the audit runs: tick the clock and ask for the report every few seconds.
  useEffect(() => {
    if (status !== 'running' || !auditId) return undefined;
    const started = Date.now();
    let stopped = false;
    const tick = setInterval(() => setElapsed(Math.round((Date.now() - started) / 1000)), 1000);
    const poll = async () => {
      if (stopped) return;
      if (Date.now() - started > GIVE_UP_MS) {
        setStatus('slow');
        return;
      }
      try {
        const response = await fetch(`/api/audyt/${auditId}`, { cache: 'no-store' });
        const report = await response.json();
        if (report.status && report.status !== 'pending') {
          navigate(`${REPORT_PATH}?id=${auditId}`);
          return;
        }
      } catch (err) {
        // A missed poll is fine; the next one tries again.
      }
      setTimeout(poll, POLL_MS);
    };
    const first = setTimeout(poll, POLL_MS * 4);
    return () => {
      stopped = true;
      clearInterval(tick);
      clearTimeout(first);
    };
  }, [status, auditId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setError('');
    const url = form.url.value.trim();
    const email = form.email.value.trim();
    if (!url || !email) {
      setError('Wpisz adres strony i e-mail, na który wyślemy raport.');
      return;
    }
    setStatus('sending');
    const eventId = newEventId();
    try {
      const response = await fetch('/api/audyt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          email,
          competitor_url: form.competitor ? form.competitor.value.trim() : '',
          industry,
          consent_marketing: marketing,
          page_url: `${window.location.origin}${window.location.pathname}`,
          event_id: eventId,
          elapsed_ms: Date.now() - openedAt.current,
          [HONEYPOT_NAME]: form[HONEYPOT_NAME].value,
          ...attributionFields(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.id) {
        setError(data.error || `Nie udało się zamówić audytu. Spróbuj jeszcze raz albo zadzwoń: ${PHONE_DISPLAY}.`);
        setStatus('idle');
        return;
      }
      trackTool('Audyt strony', true);
      setAuditId(data.id);
      setStatus('running');
    } catch (err) {
      setError(`Brak połączenia. Spróbuj jeszcze raz albo zadzwoń: ${PHONE_DISPLAY}.`);
      setStatus('idle');
    }
  };

  if (status === 'running' || status === 'slow') {
    return (
      <div className="audit-card audit-progress" role="status" aria-live="polite">
        <h2 className="audit-progress__h">{status === 'slow' ? 'Ta strona sprawdza się dłużej' : 'Sprawdzamy Twoją stronę'}</h2>
        {status === 'slow' ? (
          <p className="ink-2">Raport przyjdzie na Twój e-mail, gdy będzie gotowy. Możesz zamknąć tę stronę.</p>
        ) : (
          <ol className="audit-progress__steps">
            {STEPS.map(([label, at], index) => {
              const next = STEPS[index + 1]?.[1] ?? Infinity;
              const state = elapsed >= next ? 'done' : elapsed >= at ? 'now' : 'wait';
              return (
                <li key={label} className={`audit-progress__step is-${state}`}>
                  {state === 'done' ? <Check size={18} aria-hidden="true" /> : state === 'now' ? <Loader2 className="spin" size={18} aria-hidden="true" /> : <span className="audit-progress__dot" aria-hidden="true" />}
                  <span>{label}</span>
                </li>
              );
            })}
          </ol>
        )}
        <p className="note">{status === 'slow' ? `Link do raportu: ${window.location.origin}${REPORT_PATH}?id=${auditId}` : `Mija ${elapsed} s. Zwykle trwa to około minuty.`}</p>
      </div>
    );
  }

  const busy = status === 'sending';
  return (
    <form className="audit-card audit-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${idPrefix}-url`}>Adres Twojej strony</label>
        <input id={`${idPrefix}-url`} className="input" type="text" name="url" inputMode="url" autoComplete="url" placeholder="np. twojafirma.pl" required disabled={busy} />
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-email`}>E-mail do raportu</label>
        <input id={`${idPrefix}-email`} className="input" type="email" name="email" inputMode="email" autoComplete="email" placeholder="kontakt@twojafirma.pl" required disabled={busy} />
      </div>
      {competitorOpen ? (
        <div className="field">
          <label htmlFor={`${idPrefix}-rival`}>Strona konkurenta (opcjonalnie)</label>
          <input id={`${idPrefix}-rival`} className="input" type="text" name="competitor" inputMode="url" placeholder="np. konkurent.pl" disabled={busy} />
        </div>
      ) : (
        <button type="button" className="link audit-form__more" onClick={() => setCompetitorOpen(true)} disabled={busy}>
          + Porównaj z konkurentem (opcjonalnie)
        </button>
      )}
      <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
        {busy ? (
          <>
            <Loader2 className="spin" size={18} aria-hidden="true" /> Wysyłanie
          </>
        ) : (
          <>
            Wyślij mi raport
            <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="note audit-form__info">
        {'Wysyłając formularz, zamawiasz bezpłatny raport z audytu podanej strony. Wyślemy go na Twój e-mail. Raport przygotowuje automat z pomocą sztucznej inteligencji, a jego wynik nie jest dla Ciebie wiążący. Administratorem danych jest Michał Pakuła (VisiLogo). Szczegóły: '}
        <Link className="link" to="/regulamin">
          regulamin audytu
        </Link>
        {' i '}
        <Link className="link" to="/polityka-prywatnosci">
          polityka prywatności
        </Link>
        .
      </p>
      <label className="check">
        <input type="checkbox" name="consent_marketing" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} disabled={busy} />
        <span>{AUDIT_MARKETING_TEXT}</span>
      </label>
    </form>
  );
};

export default AuditForm;
