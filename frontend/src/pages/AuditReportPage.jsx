import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Download, Minus, X } from 'lucide-react';
import Seo from '../components/Seo';
import { Crumbs } from '../components/studio/ui';
import { AUDIT_PATH, REPORT_PATH } from '../data/audit';
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';
import { isPrerender } from '../lib/consent';

/*
 * The audit report at /raport-audytu?id=… . Prerendered as an empty shell; the report
 * is fetched in the browser. Never indexed. ?pdf=1 opens the print dialog (save as PDF).
 */
const fmt = (n) => String(n).replace('.', ',');
const tone = (v) => (v >= 90 ? 'good' : v >= 50 ? 'mid' : 'bad');
const hoursLabel = (h) => (h === 1 ? '1 godzina' : `${fmt(h)} ${h < 5 && Number.isInteger(h) ? 'godziny' : 'godzin'}`);
const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (error) {
    return url;
  }
};
const dateLabel = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (error) {
    return '';
  }
};

const bookingLink = BOOKING_URL || '/#contact';

const Ring = ({ value, label, big = false }) => (
  <div className={`audit-ring${big ? ' audit-ring--big' : ''} audit-ring--${tone(value)}`} style={{ '--v': value }}>
    <span className="figure">{value}</span>
    {label && <span className="audit-ring__label">{label}</span>}
  </div>
);

const YesNo = ({ ok, label }) => (
  <li className={`audit-yn audit-yn--${ok === null ? 'na' : ok ? 'yes' : 'no'}`}>
    {ok === null ? <Minus size={16} aria-hidden="true" /> : ok ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
    <span>{label}</span>
  </li>
);

const Shell = ({ children }) => (
  <>
    <Seo title="Raport z audytu strony | VisiLogo" description="Raport z bezpłatnego audytu strony VisiLogo." path={REPORT_PATH} noindex />
    <header className="page-head proof">
      <div className="container">
        <Crumbs items={[{ label: 'Audyt strony', to: AUDIT_PATH }, { label: 'Raport' }]} />
        {children}
      </div>
    </header>
  </>
);

const AuditReportPage = () => {
  const { search } = useLocation();
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    // The prerendered page must stay the loading shell, or hydration in the browser fails.
    if (isPrerender()) return undefined;
    const params = new URLSearchParams(search);
    const id = params.get('id');
    if (!id) {
      setState({ status: 'missing' });
      return undefined;
    }
    let stopped = false;
    let timer;
    const load = async (attempt = 0) => {
      try {
        const response = await fetch(`/api/audyt/${encodeURIComponent(id)}`, { cache: 'no-store' });
        const data = await response.json();
        if (stopped) return;
        if (!response.ok) setState({ status: 'missing', message: data.error });
        else if (data.status === 'pending') {
          setState({ status: 'pending' });
          if (attempt < 50) timer = setTimeout(() => load(attempt + 1), 3000);
        } else {
          setState({ status: data.status, report: { ...data, id } });
          if (params.get('pdf') === '1' && data.status === 'ready') setTimeout(() => window.print(), 600);
        }
      } catch (error) {
        if (!stopped) setState({ status: 'error' });
      }
    };
    load();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [search]);

  if (state.status === 'loading' || state.status === 'pending') {
    return (
      <Shell>
        <h1>{state.status === 'pending' ? 'Raport jeszcze się przygotowuje' : 'Wczytujemy raport'}</h1>
        <p className="lead">{state.status === 'pending' ? 'To zwykle trwa około minuty. Strona odświeży się sama.' : 'Chwileczkę.'}</p>
      </Shell>
    );
  }
  if (state.status !== 'ready') {
    return (
      <Shell>
        <h1>{state.status === 'failed' ? 'Nie udało się sprawdzić tej strony' : 'Nie znaleźliśmy tego raportu'}</h1>
        <p className="lead">
          {nb(
            state.status === 'failed'
              ? `Strona ${state.report ? host(state.report.url) : ''} nie dała się zbadać automatycznie. Zadzwoń (${PHONE_DISPLAY}) albo zostaw kontakt, a sprawdzimy ją ręcznie, bezpłatnie.`
              : state.message || 'Link mógł się skrócić przy kopiowaniu albo raport jest już usunięty. Możesz zamówić nowy audyt.',
          )}
        </p>
        <div className="actions">
          <Link to={AUDIT_PATH} className="btn btn--primary">
            Zamów nowy audyt
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={PHONE_HREF} className="btn">{`Zadzwoń: ${PHONE_DISPLAY}`}</a>
        </div>
      </Shell>
    );
  }

  const r = state.report;
  const ps = r.pagespeed;
  const fs = r.firstScreen;
  const domain = host(r.finalUrl || r.url);

  return (
    <>
      <Seo title={`Raport z audytu: ${domain} | VisiLogo`} description="Raport z bezpłatnego audytu strony VisiLogo." path={REPORT_PATH} noindex />
      <header className="page-head proof audit-report__head">
        <div className="container">
          <Crumbs items={[{ label: 'Audyt strony', to: AUDIT_PATH }, { label: 'Raport' }]} />
          <div className="audit-report__top">
            <div>
              <p className="label">{`Raport z audytu, ${dateLabel(r.finishedAt || r.createdAt)}`}</p>
              <h1 className="audit-report__h1">{domain}</h1>
              <p className="lead">
                {nb(
                  r.top.length
                    ? `Znaleźliśmy ${r.top.length + r.other.length} ${r.top.length + r.other.length === 1 ? 'rzecz' : 'rzeczy'} do poprawy. Poniżej 3 najważniejsze, z tym, co oznaczają dla Twoich klientów i jak je naprawić.`
                    : 'Nie znaleźliśmy poważnych problemów. Strona jest szybka i ma kontakt pod ręką.',
                )}
              </p>
              <div className="actions audit-report__actions">
                <a href={bookingLink} className="btn btn--primary">
                  Omów raport na bezpłatnej rozmowie
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <button type="button" className="btn" onClick={() => window.print()}>
                  <Download size={18} aria-hidden="true" />
                  Zapisz jako PDF
                </button>
              </div>
            </div>
            <div className="audit-report__score">
              <Ring value={r.score} big />
              <p className="label">Ocena strony</p>
            </div>
          </div>
        </div>
      </header>

      {r.top.length > 0 && (
        <section className="section section--s" aria-labelledby="audit-top">
          <div className="container">
            <h2 id="audit-top">3 najważniejsze problemy</h2>
            <ol className="audit-issues">
              {r.top.map((issue, index) => (
                <li key={issue.id} className={`audit-issue audit-issue--s${issue.severity}`}>
                  <span className="figure audit-issue__n">{String(index + 1)}</span>
                  <div>
                    <p className="label">{issue.area}</p>
                    <h3>{nb(issue.title)}</h3>
                    <p className="ink-2">{nb(issue.detail)}</p>
                    <p className="audit-issue__fix">{nb(`Jak to poprawić: ${issue.fix}`)}</p>
                  </div>
                  <span className="audit-issue__h">{`ok. ${fmt(issue.hours)} h`}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section--band section section--s" aria-labelledby="audit-plan">
        <div className="container audit-plan">
          <div>
            <h2 id="audit-plan">Co proponujemy</h2>
            <p className="lead">{nb(r.top.length ? `Wszystkie poprawki z raportu to około ${hoursLabel(r.hours)} pracy.` : 'Na dziś nie ma czego naprawiać.')}</p>
          </div>
          <div className="plan plan--lead audit-plan__card">
            <p className="label">Dopasowany pakiet</p>
            <h3>{r.plan.name}</h3>
            <p className="figure audit-plan__price">{r.plan.price}</p>
            <p>{nb(r.plan.why)}</p>
            <div className="actions">
              <a href={bookingLink} className="btn btn--primary">
                Umów bezpłatną konsultację
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link to={r.plan.href} className="btn btn--on-ink">
                Zobacz pakiet
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--s" aria-labelledby="audit-phone">
        <div className="container audit-phone">
          {r.hasScreenshot && (
            <figure className="shot shot--phone audit-phone__shot">
              <img src={`/api/audyt/${r.id}/zrzut`} alt={`Pierwszy ekran ${domain} na telefonie`} width="412" height="823" loading="lazy" decoding="async" />
            </figure>
          )}
          <div>
            <h2 id="audit-phone">Pierwszy ekran na telefonie</h2>
            <p className="lead">{nb(fs ? fs.first_impression : 'Tak Google widzi Twoją stronę na telefonie, zanim klient cokolwiek przewinie.')}</p>
            <ul className="audit-yn-list">
              <YesNo ok={fs && fs.confidence === 'wysoka' ? fs.business_clear : null} label="Widać, czym zajmuje się firma" />
              <YesNo ok={fs && fs.confidence === 'wysoka' ? fs.phone_visible : null} label="Widać numer telefonu" />
              <YesNo ok={fs && fs.confidence === 'wysoka' ? fs.contact_button_visible : null} label="Widać przycisk kontaktu" />
              <YesNo ok={r.checks ? r.checks.telLinks > 0 : null} label="Numer da się kliknąć" />
              <YesNo ok={r.checks ? r.checks.contactForms > 0 : null} label="Formularz na stronie głównej" />
            </ul>
          </div>
        </div>
      </section>

      {ps && (
        <section className="section--band section section--s" aria-labelledby="audit-speed">
          <div className="container">
            <h2 id="audit-speed">Pomiar Google PageSpeed (telefon)</h2>
            <ul className="audit-rings">
              <li>
                <Ring value={ps.scores.performance ?? 0} label="Wydajność" />
              </li>
              {ps.scores.accessibility !== null && (
                <li>
                  <Ring value={ps.scores.accessibility} label="Dostępność" />
                </li>
              )}
              {ps.scores.bestPractices !== null && (
                <li>
                  <Ring value={ps.scores.bestPractices} label="Dobre praktyki" />
                </li>
              )}
              {ps.scores.seo !== null && (
                <li>
                  <Ring value={ps.scores.seo} label="SEO" />
                </li>
              )}
            </ul>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Wskaźnik</th>
                    <th scope="col" className="num">{domain}</th>
                    {r.competitor && <th scope="col" className="num">{host(r.competitor.url)}</th>}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Wynik wydajności</th>
                    <td className="num">{`${ps.scores.performance}/100`}</td>
                    {r.competitor && <td className="num">{`${r.competitor.performance}/100`}</td>}
                  </tr>
                  <tr>
                    <th scope="row">Główna treść widoczna po (LCP)</th>
                    <td className="num">{ps.metrics.lcpS ? `${fmt(ps.metrics.lcpS)} s` : 'brak'}</td>
                    {r.competitor && <td className="num">{r.competitor.lcpS ? `${fmt(r.competitor.lcpS)} s` : 'brak'}</td>}
                  </tr>
                  <tr>
                    <th scope="row">Waga strony</th>
                    <td className="num">{ps.metrics.pageKb ? `${fmt(Math.round(ps.metrics.pageKb / 102.4) / 10)} MB` : 'brak'}</td>
                    {r.competitor && <td className="num">–</td>}
                  </tr>
                </tbody>
              </table>
            </div>
            {r.competitor && (
              <p className="lead audit-rival">
                {nb(
                  r.competitor.performance > ps.scores.performance
                    ? `Strona ${host(r.competitor.url)} ładuje się na telefonie szybciej niż Twoja (${r.competitor.performance} wobec ${ps.scores.performance} na 100).`
                    : `Twoja strona ładuje się na telefonie co najmniej tak szybko jak ${host(r.competitor.url)} (${ps.scores.performance} wobec ${r.competitor.performance} na 100).`,
                )}
              </p>
            )}
          </div>
        </section>
      )}

      {(r.other.length > 0 || r.notes.length > 0) && (
        <section className="section section--s" aria-labelledby="audit-other">
          <div className="container">
            <h2 id="audit-other">Pozostałe uwagi</h2>
            <ul className="audit-other">
              {r.other.map((issue) => (
                <li key={issue.id}>
                  <h3>{nb(issue.title)}</h3>
                  <p className="ink-2">{nb(`${issue.detail} ${issue.fix}`)}</p>
                </li>
              ))}
            </ul>
            {r.notes.map((note) => (
              <p key={note} className="note">
                {note}
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="section--ink cta-band" aria-labelledby="audit-cta">
        <div className="container cta-band__grid">
          <h2 id="audit-cta">{nb('Omówmy raport na bezpłatnej rozmowie')}</h2>
          <p>{nb('Wideo przez Google Meet. Powiemy, od czego zacząć i ile to kosztuje, bez zobowiązań. Wolisz od razu porozmawiać? Zadzwoń.')}</p>
          <div className="actions">
            <a href={bookingLink} className="btn btn--primary">
              Wybierz termin
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={PHONE_HREF} className="btn btn--on-ink">{`Zadzwoń: ${PHONE_DISPLAY}`}</a>
          </div>
        </div>
      </section>

      <div className="container">
        <p className="note audit-disclaimer">
          {nb(
            `Raport przygotował automat VisiLogo z pomocą sztucznej inteligencji na podstawie pomiaru Google PageSpeed (telefon) i kodu strony głównej ${domain}. Ma charakter informacyjny, może zawierać błędy i nie jest ofertą. Szacunek godzin dotyczy typowej strony; dokładną cenę podajemy po bezpłatnej diagnozie.`,
          )}
        </p>
      </div>
    </>
  );
};

export default AuditReportPage;
