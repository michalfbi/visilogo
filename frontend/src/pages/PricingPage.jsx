import React from 'react';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { JobLists, PlanSet } from '../components/Pricing';
import { CtaBand, Head, PageHead } from '../components/studio/ui';
import { bundleSet, planSets, socialSet } from '../data/offer';

const sets = [bundleSet, ...planSets, socialSet];
import { crumbSchema } from '../lib/schema';
import { nb } from '../lib/typo';

const PATH = '/cennik';

const PricingPage = () => (
  <>
    <Seo
      title="Cennik: strony internetowe, naprawa stron i opieka | VisiLogo"
      description="Ceny od: strona wizytówka od 1 900 zł, strona firmowa od 3 490 zł, opieka od 249 zł miesięcznie, naprawa strony od 290 zł, social media od 490 zł miesięcznie. Zdalnie w całej Polsce."
      path={PATH}
      jsonLd={crumbSchema([{ name: 'Cennik', path: PATH }])}
    />

    <PageHead
      crumbs={[{ label: 'Cennik' }]}
      art="talk"
      title="Cennik stron internetowych, napraw i opieki"
      lead="Przy każdej usłudze podajemy cenę „od”. Każdą stronę i naprawę wyceniamy indywidualnie: dokładną kwotę i termin dostajesz na piśmie w ciągu 24 godzin, zanim cokolwiek zaczniemy. Ceny netto, doliczamy 23% VAT."
      wide
    >
      <div className="actions">
        <a href="/#contact" className="btn btn--primary">
          Wycena indywidualna w 24 h
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </PageHead>

    {sets.map((set) => (
      <section key={set.id} id={set.id} className="section section--s" aria-labelledby={`set-${set.id}`}>
        <div className="container">
          <Head id={`set-${set.id}`} title={set.title} lead={set.description} />
          <PlanSet set={set} />
        </div>
      </section>
    ))}

    <section id="pojedyncze" className="section section--s" aria-labelledby="jobs-title">
      <div className="container">
        <Head id="jobs-title" title="Pojedyncze naprawy i dodatki" lead="Gdy nie potrzebujesz całego pakietu." />
        <JobLists />
        <p className="ink-2 joblists__note">{nb('Domenę i hosting opłacasz bezpośrednio u dostawcy, zwykle 200–400 zł rocznie. Pomagamy je wybrać i skonfigurować.')}</p>
      </div>
    </section>

    <CtaBand title="Nie wiesz, który pakiet wybrać?" text="Opisz w dwóch zdaniach, co masz i czego potrzebujesz. Dobierzemy zakres i w ciągu 24 godzin podamy dokładną cenę." primary={{ href: '/#contact', label: 'Wycena indywidualna w 24 h' }} />
  </>
);

export default PricingPage;
