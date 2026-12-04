import React from 'react';
import { Check } from 'lucide-react';
import Seo from '../components/Seo';
import AuditForm from '../components/AuditForm';
import ToolsStrip from '../components/studio/ToolsStrip';
import { Head, PageHead } from '../components/studio/ui';
import { AUDIT_CHECKS, AUDIT_GETS, AUDIT_INDUSTRIES, AUDIT_PATH } from '../data/audit';
import { crumbSchema } from '../lib/schema';
import { nb } from '../lib/typo';

/*
 * "Audyt strony w 60 sekund". The main page and the three industry pages for ads share this layout:
 * the form sits in the page head, so on a phone it is the first thing after the headline.
 */
const AuditPage = ({ slug }) => {
  const variant = slug ? AUDIT_INDUSTRIES[slug] : null;
  const path = slug ? `${AUDIT_PATH}/${slug}` : AUDIT_PATH;
  const title = variant?.title || 'Darmowy audyt strony w 60 sekund';
  const lead =
    variant?.lead ||
    'Wpisz adres swojej strony. Sprawdzimy ją tak, jak widzi ją klient na telefonie, i po około minucie pokażemy 3 rzeczy, które najbardziej kosztują Cię klientów, z szacunkiem godzin i ceną poprawek.';
  const seoTitle = variant?.seoTitle || 'Darmowy audyt strony internetowej w 60 sekund | VisiLogo';
  const seoDescription =
    variant?.seoDescription ||
    'Bezpłatny audyt strony firmowej: szybkość na telefonie z Google PageSpeed, pierwszy ekran oczami klienta, kontakt i podstawy Google. 3 problemy, godziny i cena poprawek w minutę.';
  const crumbs = variant ? [{ label: 'Audyt strony', to: AUDIT_PATH }, { label: variant.crumb }] : [{ label: 'Narzędzia' }, { label: 'Audyt strony' }];

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={path}
        jsonLd={crumbSchema(variant ? [{ name: 'Audyt strony', path: AUDIT_PATH }, { name: variant.crumb, path }] : [{ name: 'Audyt strony', path: AUDIT_PATH }])}
      />
      <PageHead crumbs={crumbs} title={title} lead={lead} aside={<AuditForm industry={variant?.industry || ''} idPrefix={slug || 'audit'} />}>
        <ul className="audit-points">
          {(variant?.points || AUDIT_GETS).map((point) => (
            <li key={point}>
              <Check size={18} aria-hidden="true" />
              <span>{nb(point)}</span>
            </li>
          ))}
        </ul>
      </PageHead>

      <section className="section section--s" aria-labelledby="audit-checks">
        <div className="container">
          <Head id="audit-checks" title="Co sprawdzamy" lead="Tylko rzeczy, które da się zmierzyć albo zobaczyć na ekranie. Każdy problem w raporcie ma liczbę albo opis tego, co widać." />
          <ol className="audit-checks">
            {AUDIT_CHECKS.map(([name, desc], index) => (
              <li key={name}>
                <span className="figure audit-checks__n">{String(index + 1).padStart(2, '0')}</span>
                <h3>{name}</h3>
                <p className="ink-2">{nb(desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section--band section section--s" aria-labelledby="audit-after">
        <div className="container">
          <Head
            id="audit-after"
            title="Co dalej z raportem"
            lead="Raport jest Twój, bez zobowiązań. Poprawki możesz zrobić sam albo z kimkolwiek. Jeśli chcesz, omówimy go na bezpłatnej rozmowie wideo i powiemy, co zrobić najpierw."
          />
        </div>
      </section>

      <ToolsStrip current={AUDIT_PATH} />
    </>
  );
};

export const AuditDentalPage = () => <AuditPage slug="gabinety-stomatologiczne" />;
export const AuditAutoPage = () => <AuditPage slug="warsztaty-samochodowe" />;
export const AuditLocalPage = () => <AuditPage slug="uslugi-lokalne" />;

export default AuditPage;
