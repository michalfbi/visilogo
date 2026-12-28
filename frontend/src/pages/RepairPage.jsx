import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import FAQ from '../components/FAQ';
import SpeedProof from '../components/SpeedProof';
import { JobLists, PlanSet } from '../components/Pricing';
import { Link } from 'react-router-dom';
import { CtaBand, Head, PageHead } from '../components/studio/ui';
import { Ledger, StepsBand } from '../components/studio/blocks';
import { planSets, repairPlans } from '../data/offer';
import { fallbackBlogPosts } from '../data/blogPosts';
import { repairFaqs } from '../data/faq';
import { crumbSchema, faqSchema, serviceSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';

const PATH = '/naprawa-stron-internetowych';
// Every article about a broken site; price articles belong to other pages.
const guides = fallbackBlogPosts.filter((post) => post.category !== 'Ceny');
const DESCRIPTION =
  'Naprawa stron internetowych: błędy, wolne ładowanie, wirusy, problemy na telefonie. Diagnoza bezpłatna, naprawa od 199 zł netto, 30 dni gwarancji. Zdalnie w całej Polsce.';

const problems = [
  'Strona ładuje się na telefonie dłużej niż kilka sekund.',
  'Po aktualizacji pojawił się biały ekran albo komunikat o błędzie.',
  'Formularz kontaktowy nie wysyła wiadomości.',
  'Na telefonie tekst wychodzi poza ekran, a przyciski są za małe.',
  'Przeglądarka pokazuje ostrzeżenie „Niezabezpieczona”.',
  'Strona przekierowuje na obce adresy albo wyświetla cudze reklamy.',
  'Nikt nie pamięta hasła do panelu, a twórca strony nie odbiera telefonu.',
];

const solutions = [
  'Bezpłatna diagnoza: sprawdzamy przyczynę i mówimy, czy naprawa się opłaca.',
  'Kopia zapasowa całej strony przed pierwszą zmianą.',
  'Naprawa usterki i test na telefonie oraz komputerze.',
  'Przyspieszenie: obrazy, skrypty i pamięć podręczna.',
  'Usunięcie złośliwego kodu i zabezpieczenie strony.',
  'Odzyskanie dostępu do panelu strony i hostingu.',
  '30 dni gwarancji: jeśli ta sama usterka wróci, poprawiamy bez dopłaty.',
];

const steps = [
  { title: 'Zgłoszenie', desc: 'Dzwonisz albo zostawiasz adres strony i krótki opis problemu. Nie musisz znać fachowych nazw.' },
  { title: 'Bezpłatna diagnoza', desc: 'Sprawdzamy stronę i ustalamy przyczynę, zwykle w ciągu jednego dnia roboczego.' },
  { title: 'Cena i zgoda', desc: 'Dostajesz opis problemu, cenę i termin. Niczego nie zmieniamy bez Twojej akceptacji.' },
  { title: 'Naprawa i raport', desc: 'Robimy kopię, naprawiamy, testujemy. Na koniec dostajesz krótki opis tego, co zmieniliśmy.' },
];

const RepairPage = () => (
  <>
    <Seo
      title="Naprawa stron internetowych – diagnoza bezpłatna | VisiLogo"
      description={DESCRIPTION}
      path={PATH}
      jsonLd={[
        serviceSchema({ name: 'Naprawa stron internetowych', description: DESCRIPTION, path: PATH, plans: repairPlans }),
        faqSchema(repairFaqs),
        crumbSchema([{ name: 'Naprawa stron internetowych', path: PATH }]),
      ]}
    />

    <PageHead
      crumbs={[{ label: 'Naprawa stron' }]}
      art="repair"
      title="Naprawa stron internetowych: błędy, wolne ładowanie, wirusy"
      lead="Strona nie działa, wyświetla błąd albo odstrasza klientów na telefonie? Bezpłatnie sprawdzamy przyczynę, podajemy cenę i naprawiamy. Zdalnie w całej Polsce."
      wide
      aside={
        <div className="price-tag">
          <span className="label">Naprawa od</span>
          <span className="figure">
            199
            <small>zł netto</small>
          </span>
          <span className="label">Diagnoza bezpłatna, 30 dni gwarancji</span>
        </div>
      }
    >
      <div className="actions">
        <a href="/#contact" className="btn btn--primary">
          Zamów bezpłatną diagnozę
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </PageHead>

    <Ledger
      label="Objawy i naprawa"
      problemsTitle="Po czym poznać, że strona wymaga naprawy"
      problems={problems}
      solutionsTitle="Co z tym robimy"
      solutions={solutions}
    />

    <section id="pakiety" className="section section--s" aria-labelledby="repair-plans-title">
      <div className="container">
        <Head id="repair-plans-title" title="Ceny napraw" lead={planSets[1].description} />
        <PlanSet set={planSets[1]} />
        <div className="joblists-wrap">
          <JobLists only="Pojedyncze naprawy" />
        </div>
      </div>
    </section>

    <StepsBand
      id="repair-steps-title"
      title="Jak wygląda naprawa"
      lead="Cenę znasz, zanim cokolwiek zmienimy. Płacisz za naprawę, nie za szukanie przyczyny."
      steps={steps}
    />

    <section id="odswiezenie" className="section section--s" aria-labelledby="refresh-title">
      <div className="container split">
        <div className="split__text">
          <h2 id="refresh-title">{nb('Naprawa, odświeżenie czy nowa strona?')}</h2>
          <p className="lead">{nb('Nie każdą stronę warto naprawiać. Mówimy to przed startem, a nie po wystawieniu faktury.')}</p>
        </div>
        <dl className="rows-list split__rows">
          <div>
            <dt>Naprawa</dt>
            <dd>{nb('Gdy strona wygląda dobrze, a zawodzi jedna lub kilka rzeczy: błąd, szybkość, formularz, widok na telefonie.')}</dd>
          </div>
          <div>
            <dt>Odświeżenie</dt>
            <dd>{nb('Gdy treści i adresy są w porządku, ale wygląd i układ odstraszają. Zostają teksty i podstrony, zmienia się projekt. Od 2 400 zł netto.')}</dd>
          </div>
          <div>
            <dt>Nowa strona</dt>
            <dd>{nb('Gdy naprawa kosztowałaby ponad połowę ceny nowej strony albo zmieniła się oferta firmy. Od 1 900 zł netto.')}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="poradniki" className="section section--s" aria-labelledby="repair-guides-title">
      <div className="container split">
        <div className="split__text">
          <h2 id="repair-guides-title">{nb('Chcesz najpierw sprawdzić samodzielnie?')}</h2>
          <p className="lead">{nb('Opisaliśmy najczęstsze awarie krok po kroku. Część z nich naprawisz bez nas.')}</p>
        </div>
        <ul className="split__rows guide-links">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link className="link" to={`/blog/${guide.slug}`}>
                {nb(guide.title)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <SpeedProof />

    <FAQ faqs={repairFaqs} title="Pytania o naprawę strony" intro="Diagnoza, dostęp do strony, gwarancja i to, kiedy naprawa się nie opłaca." />

    <CtaBand
      title="Podaj adres strony, sprawdzimy ją bezpłatnie"
      text="Zwykle w ciągu jednego dnia roboczego wiesz, co jest przyczyną i ile kosztuje naprawa. Jeśli sprawa jest pilna, zadzwoń."
      primary={{ href: '/#contact', label: 'Zamów bezpłatną diagnozę' }}
    />
  </>
);

export default RepairPage;
