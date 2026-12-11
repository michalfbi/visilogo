import React from 'react';
import { Check } from 'lucide-react';
import Seo from '../components/Seo';
import { CtaBand, PageHead } from '../components/studio/ui';
import { crumbSchema } from '../lib/schema';
import { nb } from '../lib/typo';

const PATH = '/proces';

// The example below follows the "Strona firmowa" package: about 15 working days.
const phases = [
  {
    name: 'Rozmowa i wycena',
    duration: 'Dni 1–2',
    yourPart: 'Opowiadasz o firmie, pokazujesz strony, które Ci się podobają.',
    yourTime: 'Około 45 minut',
    desc: 'Zaczynamy od rozmowy: przez telefon albo online, a w świętokrzyskim także na żywo. Pytamy, co sprzedajesz, kto kupuje i z jakich miejscowości. Na tej podstawie proponujemy zakres.',
    tasks: [
      'Rozmowa o ofercie, klientach i konkurencji.',
      'Przegląd obecnej strony, jeśli ją masz.',
      'Propozycja pakietu i listy podstron.',
      'Cena, termin i umowa na piśmie.',
    ],
    deliverable: 'Zakres, cena i termin, które się nie zmieniają',
  },
  {
    name: 'Materiały i struktura',
    duration: 'Dni 3–5',
    yourPart: 'Przesyłasz logo, zdjęcia, cennik i opis usług.',
    yourTime: 'Około 1 godziny',
    desc: 'Zbieramy to, co już masz, i układamy z tego plan strony: jakie podstrony, w jakiej kolejności, co na pierwszym ekranie. Brakujące teksty porządkujemy albo piszemy.',
    tasks: [
      'Lista materiałów do przesłania, z przykładami.',
      'Plan podstron i sekcji.',
      'Uporządkowanie tekstów pod klienta i pod Google.',
      'Dobór zdjęć i kolorów do marki.',
    ],
    deliverable: 'Plan strony do akceptacji',
  },
  {
    name: 'Projekt',
    duration: 'Dni 6–8',
    yourPart: 'Oglądasz projekt i mówisz, co zmienić.',
    yourTime: 'Około 30 minut',
    desc: 'Pokazujemy projekt pierwszego ekranu i jednej podstrony, na telefonie i na komputerze. Akceptujesz kierunek, zanim powstanie reszta, więc nie płacisz za poprawianie gotowej strony.',
    tasks: [
      'Projekt pierwszego ekranu w wersji na telefon i komputer.',
      'Kolory, czcionki i styl zdjęć.',
      'Układ oferty, cennika i kontaktu.',
      'Pierwsza runda poprawek.',
    ],
    deliverable: 'Zaakceptowany wygląd strony',
  },
  {
    name: 'Budowa i poprawki',
    duration: 'Dni 9–13',
    yourPart: 'Sprawdzasz stronę pod adresem testowym.',
    yourTime: 'Około 1 godziny',
    desc: 'Budujemy całą stronę pod adresem testowym, którego nie widzi Google. Klikasz po niej jak klient i zgłaszasz poprawki w ramach rund z pakietu.',
    tasks: [
      'Wszystkie podstrony z treścią i zdjęciami.',
      'Formularze, przycisk „Zadzwoń”, mapa dojazdu.',
      'Ustawienia pod Google: tytuły, opisy, mapa strony.',
      'Testy na telefonach i w kilku przeglądarkach.',
    ],
    deliverable: 'Gotowa strona pod adresem testowym',
  },
  {
    name: 'Start',
    duration: 'Dni 14–15',
    yourPart: 'Akceptujesz stronę i odbierasz dostępy.',
    yourTime: 'Około 15 minut',
    desc: 'Podpinamy domenę i certyfikat SSL, włączamy statystyki i zgłaszamy stronę do Google. Dostajesz pełne dostępy: strona, domena i hosting należą do Ciebie.',
    tasks: [
      'Podpięcie domeny i certyfikatu SSL.',
      'Przekierowania ze starej strony, jeśli była.',
      'Statystyki odwiedzin i zapytań.',
      'Zgłoszenie strony do Google.',
    ],
    deliverable: 'Działająca strona pod Twoim adresem',
  },
  {
    name: 'Opieka',
    duration: 'Po starcie, dobrowolnie',
    yourPart: 'Wysyłasz zmiany, gdy coś się zmienia w firmie.',
    yourTime: 'Tyle, ile potrzebujesz',
    desc: 'Przez 12 miesięcy poprawiamy błędy w działaniu strony w ramach gwarancji. Jeśli chcesz, żeby ktoś robił aktualizacje, kopie zapasowe i zmiany w treści, zostajesz w opiece od 249 zł netto miesięcznie.',
    tasks: [
      'Gwarancja na działanie strony przez 12 miesięcy.',
      'Aktualizacje i kopie zapasowe.',
      'Zmiany w treści: ceny, zdjęcia, aktualności.',
      'Monitoring działania strony.',
    ],
    deliverable: 'Strona, która za rok działa tak samo dobrze',
  },
];

// Working-day spans for the timeline strip; the last phase is ongoing.
const SPANS = [
  [1, 2],
  [3, 5],
  [6, 8],
  [9, 13],
  [14, 15],
];

const Timeline = () => (
  <figure className="timeline" aria-label="Oś czasu budowy strony firmowej: 15 dni roboczych i opieka">
    <div className="timeline__track">
      {SPANS.map(([from, to], i) => (
        <a key={from} href={`#etap-${i + 1}`} className="timeline__seg" style={{ flexGrow: to - from + 2 }}>
          <span className="timeline__num">{i + 1}</span>
          <span className="timeline__days">
            {`dni ${from}–${to}`}
          </span>
        </a>
      ))}
      <a href="#etap-6" className="timeline__seg timeline__seg--open" style={{ flexGrow: 4 }}>
        <span className="timeline__num">6</span>
        <span className="timeline__days">opieka</span>
      </a>
    </div>
    <figcaption className="label">
      Przykład dla pakietu Strona firmowa: około 15 dni roboczych od przesłania materiałów. Wizytówka powstaje szybciej, strona rozbudowana dłużej.
    </figcaption>
  </figure>
);

const Phase = ({ step, index }) => (
  <article id={`etap-${index + 1}`} className="phase" aria-labelledby={`etap-${index + 1}-t`}>
    <div className="phase__id">
      <span className="phase__num" aria-hidden="true">
        {index + 1}
      </span>
      <span className="label">{step.duration}</span>
    </div>
    <div className="phase__main">
      <h2 id={`etap-${index + 1}-t`}>
        <span className="visually-hidden">{`Etap ${index + 1}: `}</span>
        {nb(step.name)}
      </h2>
      <p>{nb(step.desc)}</p>
      <p className="phase__out">
        <span className="label">Rezultat etapu</span>
        {nb(step.deliverable)}
      </p>
    </div>
    <div className="phase__side">
      <ul className="ticks">
        {step.tasks.map((task) => (
          <li key={task}>
            <Check size={16} aria-hidden="true" />
            <span>{nb(task)}</span>
          </li>
        ))}
      </ul>
      <dl className="phase__meta">
        <div>
          <dt>Od Ciebie</dt>
          <dd>{nb(step.yourPart)}</dd>
        </div>
        <div>
          <dt>Twój czas</dt>
          <dd>{step.yourTime}</dd>
        </div>
      </dl>
    </div>
  </article>
);

const ProcessPage = () => (
  <>
    <Seo
      title="Jak powstaje strona internetowa: 6 etapów | VisiLogo"
      description="Od rozmowy do działającej strony w około 15 dni roboczych. Zobacz, co robimy na każdym etapie, czego potrzebujemy od Ciebie i ile zajmie Ci to czasu."
      path={PATH}
      jsonLd={crumbSchema([{ name: 'Proces', path: PATH }])}
    />

    <PageHead
      crumbs={[{ label: 'Proces' }]}
      art="sketch"
      title="Jak powstaje strona: sześć etapów bez niespodzianek"
      lead="Wiesz, co dzieje się w każdym tygodniu, czego potrzebujemy od Ciebie i ile zajmie Ci to czasu. Zakres, cena i termin są ustalone, zanim zaczniemy."
      wide
    >
      <Timeline />
    </PageHead>

    <section className="section section--s" aria-label="Etapy współpracy">
      <div className="container phases">
        {phases.map((step, index) => (
          <Phase key={step.name} step={step} index={index} />
        ))}
      </div>
    </section>

    <CtaBand
      title="Wiesz już, jak pracujemy. Zacznijmy od rozmowy."
      text="Pierwszy etap nic nie kosztuje: rozmowa, propozycja zakresu, cena i termin."
      secondary={{ href: '/cennik', label: 'Zobacz cennik' }}
    />
  </>
);

export default ProcessPage;
