import React from 'react';
import { ArrowRight, BarChart3, Gauge, LayoutTemplate, MapPin, Phone, Search, Smartphone } from 'lucide-react';
import Seo from '../components/Seo';
import FAQ from '../components/FAQ';
import SpeedProof from '../components/SpeedProof';
import { JobLists, PlanSet } from '../components/Pricing';
import { CtaBand, Head, PageHead } from '../components/studio/ui';
import { CardGrid, StepsBand, Towns } from '../components/studio/blocks';
import { homeProcess, planSets, sitePlans } from '../data/offer';
import { siteFaqs } from '../data/faq';
import { crumbSchema, faqSchema, serviceSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const PATH = '/strony-internetowe-kielce';
const DESCRIPTION =
  'Tworzenie stron internetowych w Kielcach i świętokrzyskim. Wizytówka 1 900 zł, strona firmowa 3 900 zł netto. Stała cena, termin na piśmie, spotkanie u Ciebie w firmie.';

const included = [
  {
    icon: LayoutTemplate,
    title: 'Projekt pod Twoją branżę',
    text: 'Układ strony wynika z tego, o co pytają Twoi klienci: oferta, cennik, dojazd, kontakt.',
  },
  {
    icon: Smartphone,
    title: 'Najpierw telefon',
    text: 'Klient lokalnej firmy najczęściej szuka jej na telefonie. Dlatego stronę projektujemy na mały ekran, a dopiero potem na komputer.',
  },
  {
    icon: Gauge,
    title: 'Szybkie ładowanie',
    text: 'Lekkie zdjęcia i czysty kod. Wolna strona traci odwiedzających, zanim zobaczą ofertę.',
  },
  {
    icon: Search,
    title: 'Podstawy widoczności w Google',
    text: 'Tytuły, opisy, mapa strony i dane o firmie ustawione pod wyszukiwania typu „usługa + miasto”.',
  },
  {
    icon: Phone,
    title: 'Kontakt bez szukania',
    text: 'Przycisk „Zadzwoń”, formularz i mapa dojazdu widoczne od pierwszego ekranu.',
  },
  {
    icon: BarChart3,
    title: 'Statystyki od pierwszego dnia',
    text: 'Widzisz, ile osób odwiedza stronę, skąd przychodzą i ile z nich dzwoni lub pisze.',
  },
];

const SitesPage = () => (
  <>
    <Seo
      title="Strony internetowe Kielce – od 1 900 zł netto | VisiLogo"
      description={DESCRIPTION}
      path={PATH}
      jsonLd={[
        serviceSchema({ name: 'Tworzenie stron internetowych', description: DESCRIPTION, path: PATH, plans: sitePlans }),
        faqSchema(siteFaqs),
        crumbSchema([{ name: 'Strony internetowe Kielce', path: PATH }]),
      ]}
    />

    <PageHead
      crumbs={[{ label: 'Strony internetowe' }]}
      art="new"
      title="Strony internetowe dla firm z Kielc i świętokrzyskiego"
      lead="Budujemy strony, które lokalny klient rozumie w kilka sekund: co robisz, ile to kosztuje i jak się z Tobą skontaktować. Stała cena i termin na piśmie przed startem."
      wide
      aside={
        <div className="price-tag">
          <span className="label">Cena od</span>
          <span className="figure">
            1 900
            <small>zł netto</small>
          </span>
          <span className="label">Wizytówka w 7–10 dni roboczych</span>
        </div>
      }
    >
      <div className="actions">
        <a href="/#contact" className="btn btn--primary">
          Zamów bezpłatną wycenę
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </PageHead>

    <section className="section section--s" aria-labelledby="included-title">
      <div className="container">
        <Head id="included-title" title="Co dostajesz w każdej stronie" lead="Niezależnie od pakietu. To podstawa, bez której strona tylko istnieje." />
        <CardGrid items={included} />
      </div>
    </section>

    <section id="pakiety" className="section section--s" aria-labelledby="plans-title">
      <div className="container">
        <Head id="plans-title" title="Pakiety i ceny" lead={planSets[0].description} />
        <PlanSet set={planSets[0]} />
        <div className="joblists-wrap">
          <JobLists only="Dodatki do strony" />
          <p className="ink-2 joblists__note">
            <MapPin size={16} aria-hidden="true" /> Domenę i hosting opłacasz bezpośrednio u dostawcy, zwykle 200–400 zł rocznie. Pomagamy je wybrać i skonfigurować.
          </p>
        </div>
      </div>
    </section>

    <StepsBand
      id="steps-title"
      title="Jak powstaje strona"
      lead="Cztery etapy w stałej kolejności. Na każdym widzisz postęp i to Ty podejmujesz decyzje."
      steps={homeProcess}
      note="Termin liczymy od dnia, w którym dostaniemy materiały: logo, zdjęcia i opis oferty."
    />

    <section className="section section--s" aria-labelledby="area-title">
      <div className="container">
        <Head id="area-title" title="Kielce i całe województwo" lead="Pierwsze spotkanie w Twojej firmie jest bezpłatne. Resztę da się załatwić przez telefon." stack />
        <Towns lead="Robimy strony internetowe dla firm z" />
      </div>
    </section>

    <SpeedProof
      title="Najpierw sprawdź, co masz"
      text="Masz już stronę? Zanim zdecydujesz o nowej, sprawdź ją w darmowym teście szybkości. Czasem wystarczy naprawa albo odświeżenie, a nie budowa od zera."
    />

    <FAQ faqs={siteFaqs} title="Pytania o nową stronę" intro="Ceny, terminy, teksty i to, do kogo należy strona." />

    <CtaBand title="Powiedz, czym zajmuje się Twoja firma" text="W ciągu jednego dnia roboczego dostaniesz propozycję zakresu, cenę i termin. Bez zobowiązań." />
  </>
);

export default SitesPage;
