import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import FAQ from '../components/FAQ';
import { PlanSet } from '../components/Pricing';
import { CtaBand, Head, PageHead } from '../components/studio/ui';
import { Ledger } from '../components/studio/blocks';
import { carePlans, planSets } from '../data/offer';
import { careFaqs } from '../data/faq';
import { crumbSchema, faqSchema, serviceSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const PATH = '/opieka-nad-strona';
const DESCRIPTION =
  'Opieka nad stroną internetową od 249 zł netto miesięcznie: aktualizacje, kopie zapasowe, monitoring i zmiany w treści. Także dla stron, których nie robiliśmy.';

const problems = [
  'Nieaktualny system i wtyczki ułatwiają włamanie na stronę.',
  'Bez kopii zapasowej jedna awaria oznacza budowę strony od nowa.',
  'Certyfikat SSL albo domena wygasa i strona znika z dnia na dzień.',
  'Cennik i godziny otwarcia sprzed dwóch lat wprowadzają klientów w błąd.',
  'O tym, że strona nie działa, dowiadujesz się od klienta.',
];

const solutions = [
  'Aktualizujemy system strony i wtyczki, a po aktualizacji sprawdzamy, czy wszystko działa.',
  'Robimy regularne kopie zapasowe, żeby stronę dało się szybko przywrócić.',
  'Pilnujemy terminów domeny i certyfikatu SSL.',
  'Wprowadzamy zmiany w treści: ceny, zdjęcia, godziny, aktualności.',
  'Monitorujemy działanie strony i reagujemy, gdy przestanie odpowiadać.',
];

const CarePage = () => (
  <>
    <Seo
      title="Opieka nad stroną internetową – od 249 zł miesięcznie | VisiLogo"
      description={DESCRIPTION}
      path={PATH}
      jsonLd={[
        serviceSchema({ name: 'Opieka nad stroną internetową', description: DESCRIPTION, path: PATH, plans: carePlans }),
        faqSchema(careFaqs),
        crumbSchema([{ name: 'Opieka nad stroną', path: PATH }]),
      ]}
    />

    <PageHead
      crumbs={[{ label: 'Opieka nad stroną' }]}
      art="care"
      title="Opieka nad stroną: aktualizacje, kopie i zmiany w treści"
      lead="Strona potrzebuje przeglądu tak jak samochód. Za stałą miesięczną kwotę pilnujemy, żeby działała, była bezpieczna i pokazywała aktualną ofertę."
      wide
      aside={
        <div className="price-tag">
          <span className="label">Abonament od</span>
          <span className="figure">
            249
            <small>zł netto / mies.</small>
          </span>
          <span className="label">Także dla stron, których nie robiliśmy</span>
        </div>
      }
    >
      <div className="actions">
        <a href="/#contact" className="btn btn--primary">
          Zapytaj o opiekę
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </PageHead>

    <Ledger
      label="Ryzyka i opieka"
      problemsTitle="Co dzieje się ze stroną bez opieki"
      problems={problems}
      solutionsTitle="Co robimy co miesiąc"
      solutions={solutions}
    />

    <section id="pakiety" className="section section--s" aria-labelledby="care-plans-title">
      <div className="container">
        <Head id="care-plans-title" title="Pakiety opieki" lead={planSets[2].description} />
        <PlanSet set={planSets[2]} />
        <p style={{ marginTop: 32 }}>
          Nie wiesz, czy opieka się opłaca?{' '}
          <Link className="link" to="/blog/opieka-nad-strona-wordpress">
            Co powinna obejmować i kiedy wystarczy robić to samemu
          </Link>
        </p>
      </div>
    </section>

    <FAQ faqs={careFaqs} title="Pytania o opiekę" intro="Zakres, hosting i zasady rezygnacji." />

    <CtaBand
      title="Sprawdzimy stan Twojej strony przed startem opieki"
      text="Przegląd na start jest bezpłatny. Dowiesz się, czy strona ma aktualizacje, kopie zapasowe i ważny certyfikat."
      primary={{ href: '/#contact', label: 'Zapytaj o opiekę' }}
    />
  </>
);

export default CarePage;
