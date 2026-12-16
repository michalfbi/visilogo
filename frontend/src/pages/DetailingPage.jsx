import React from 'react';
import { ArrowRight, Camera, CalendarCheck, MapPin, Phone, Smartphone, Star, Tag } from 'lucide-react';
import Seo from '../components/Seo';
import FAQ from '../components/FAQ';
import { PlanSet } from '../components/Pricing';
import { CtaBand, Head, PageHead } from '../components/studio/ui';
import { CardGrid, StepsBand } from '../components/studio/blocks';
import { bundlePlans, bundleSet, homeProcess } from '../data/offer';
import { works } from '../data/works';
import { crumbSchema, faqSchema, serviceSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import { nb } from '../lib/typo';

// Niche landing page for car detailing studios and car workshops from all of Poland (plan "10 000 zł", 11.12.2026).
export const DETAILING_PATH = '/strony-dla-detailingu-i-warsztatow';
const DESCRIPTION =
  'Strony internetowe dla studiów auto detailingu i warsztatów samochodowych z całej Polski: cennik usług, galeria przed i po, zapis na termin i opinie z Google. Strona od 1 900 zł, opieka od 249 zł miesięcznie.';

const included = [
  {
    icon: Tag,
    title: 'Cennik usług bez „zadzwoń po wycenę”',
    text: 'Mycie, korekta lakieru, powłoka ceramiczna, folia PPF, wymiana oleju, diagnostyka. Widełki cen przy każdej usłudze, żeby klient wiedział, czego się spodziewać.',
  },
  {
    icon: Camera,
    title: 'Galeria przed i po',
    text: 'W detailingu i blacharce zdjęcie przed i po sprzedaje lepiej niż opis. Układamy galerię według usług i rodzajów aut.',
  },
  {
    icon: CalendarCheck,
    title: 'Zapis na termin',
    text: 'Formularz z wyborem usługi, modelu auta i dogodnego dnia. Zgłoszenie trafia od razu na Twój telefon albo e-mail.',
  },
  {
    icon: Star,
    title: 'Opinie z Google na widoku',
    text: 'Ocena i prawdziwe opinie klientów przy nagłówku. Kto szuka warsztatu pierwszy raz, od razu widzi, że inni już Ci zaufali.',
  },
  {
    icon: MapPin,
    title: 'Pod wyszukiwania „usługa + miasto”',
    text: 'Osobne sekcje lub podstrony dla najważniejszych usług i miejscowości, z których przyjeżdżają klienci.',
  },
  {
    icon: Smartphone,
    title: 'Najpierw telefon',
    text: 'Większość klientów szuka warsztatu na telefonie, często w aucie. Przycisk „Zadzwoń” i dojazd są pod kciukiem od pierwszego ekranu.',
  },
];

const detailingFaqs = [
  {
    question: 'Czy robicie strony dla warsztatów spoza świętokrzyskiego?',
    answer:
      'Tak. Pracujemy zdalnie z firmami z całej Polski. Wycena, projekt, poprawki i odbiór odbywają się przez telefon, wideorozmowę i e-mail, a postęp widzisz na roboczym adresie strony.',
  },
  {
    question: 'Ile kosztuje strona dla studia detailingu albo warsztatu?',
    answer:
      'Wizytówka z cennikiem, galerią i formularzem kosztuje od 1 900 zł netto, strona z podstronami usług od 3 490 zł netto. Opieka po starcie kosztuje od 249 zł netto miesięcznie i obejmuje aktualizacje, kopie zapasowe, monitoring i 30 minut zmian w treści.',
  },
  {
    question: 'Nie mam dobrych zdjęć. Co wtedy?',
    answer:
      'Wystarczą zdjęcia z telefonu zrobione w dziennym świetle. Podpowiemy, jak je zrobić, wybierzemy najlepsze i przygotujemy je do strony, żeby ładowały się szybko.',
  },
  {
    question: 'Czy strona będzie moja, jeśli zrezygnuję z opieki?',
    answer:
      'Tak. Strona, domena i treści należą do Ciebie. Opiekę możesz wypowiedzieć po 3 miesiącach z miesięcznym wyprzedzeniem, a strona działa dalej.',
  },
];

const autotest = works.find((work) => work.id === 'autotest');

const DetailingPage = () => (
  <>
    <Seo
      title="Strony internetowe dla detailingu i warsztatów samochodowych | VisiLogo"
      description={DESCRIPTION}
      path={DETAILING_PATH}
      jsonLd={[
        serviceSchema({
          name: 'Strony internetowe dla studiów detailingu i warsztatów samochodowych',
          description: DESCRIPTION,
          path: DETAILING_PATH,
          plans: bundlePlans,
        }),
        faqSchema(detailingFaqs),
        crumbSchema([{ name: 'Strony dla detailingu i warsztatów', path: DETAILING_PATH }]),
      ]}
    />

    <PageHead
      crumbs={[{ label: 'Strony dla detailingu i warsztatów' }]}
      art="new"
      title="Strony internetowe dla studiów detailingu i warsztatów samochodowych"
      lead="Robimy strony, z których kierowca od razu wie, co robisz, ile to kosztuje i jak się zapisać na termin. Pracujemy zdalnie z firmami z całej Polski, a po starcie dbamy o stronę co miesiąc."
      wide
      aside={
        <div className="price-tag">
          <span className="label">Strona z opieką od</span>
          <span className="figure">
            1 900
            <small>zł netto</small>
          </span>
          <span className="label">+ opieka od 249 zł netto miesięcznie</span>
        </div>
      }
    >
      <div className="actions">
        <a href="/#contact" className="btn btn--primary">
          Wycena indywidualna w 24 h
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </PageHead>

    <section className="section section--s" aria-labelledby="det-included">
      <div className="container">
        <Head
          id="det-included"
          title="Co ma strona warsztatu, który dostaje telefony"
          lead="Klient szuka konkretów: czy zrobisz to w jego aucie, ile to kosztuje i kiedy ma wolny termin. Tak układamy stronę."
        />
        <CardGrid items={included} />
      </div>
    </section>

    <section id="pakiety" className="section section--s" aria-labelledby="det-plans">
      <div className="container">
        <Head id="det-plans" title="Strona + opieka" lead={bundleSet.description} />
        <PlanSet set={bundleSet} />
      </div>
    </section>

    {autotest && (
      <section className="section section--s" aria-labelledby="det-work">
        <div className="container">
          <Head id="det-work" title="Przykład z branży motoryzacyjnej" lead={autotest.summary} stack />
          <figure style={{ margin: 0 }}>
            <img
              src={autotest.thumb.src}
              width={autotest.thumb.width}
              height={autotest.thumb.height}
              alt="Strona Autotest na komputerze, zbudowana przez VisiLogo"
              loading="lazy"
              decoding="async"
              style={{ width: '100%', maxWidth: '760px', height: 'auto' }}
            />
          </figure>
          <p className="ink-2" style={{ marginTop: 'var(--space-md)' }}>
            {nb(`${autotest.name} (${autotest.domain}): ${autotest.points.map((point) => point.title.toLowerCase()).join(', ')}.`)}{' '}
            <a href={`/realizacje#${autotest.id}`} className="link">
              Zobacz całą realizację
            </a>
          </p>
        </div>
      </section>
    )}

    <StepsBand
      id="det-steps"
      title="Jak pracujemy, gdy jesteś na drugim końcu Polski"
      lead="Cztery etapy, telefon i wideorozmowa zamiast spotkań. Na każdym widzisz postęp i to Ty podejmujesz decyzje."
      steps={homeProcess}
      note="Termin liczymy od dnia, w którym dostaniemy materiały: logo, zdjęcia, cennik usług."
    />

    <FAQ faqs={detailingFaqs} title="Pytania od warsztatów i studiów detailingu" intro="Ceny, zdjęcia, praca zdalna i to, do kogo należy strona." />

    <CtaBand
      title="Napisz, czym zajmuje się Twój warsztat"
      text="W ciągu jednego dnia roboczego dostaniesz propozycję zakresu, cenę i termin. Bez zobowiązań."
    />
  </>
);

export default DetailingPage;
