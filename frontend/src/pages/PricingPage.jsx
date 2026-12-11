import React from 'react';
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
      description="Ceny netto podane wprost: strona wizytówka 1 900 zł, strona firmowa 3 490 zł, strona z opieką od 249 zł miesięcznie, naprawa strony od 290 zł, social media od 490 zł miesięcznie. Zdalnie w całej Polsce."
      path={PATH}
      jsonLd={crumbSchema([{ name: 'Cennik', path: PATH }])}
    />

    <PageHead
      crumbs={[{ label: 'Cennik' }]}
      art="talk"
      title="Cennik stron internetowych, napraw i opieki"
      lead="Wszystkie ceny są netto, doliczamy 23% VAT. Tam, gdzie zakres jest stały, podajemy stałą kwotę. Tam, gdzie zależy od strony, podajemy cenę „od” i dokładną kwotę przed startem prac."
      wide
    />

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

    <CtaBand title="Nie wiesz, który pakiet wybrać?" text="Opisz w dwóch zdaniach, co masz i czego potrzebujesz. Dobierzemy zakres i podamy cenę w ciągu jednego dnia roboczego." />
  </>
);

export default PricingPage;
