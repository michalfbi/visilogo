import React from 'react';
import { Apple, HardHat, Mountain, Stethoscope, Store, UtensilsCrossed } from 'lucide-react';
import { nb } from '../lib/typo';

const industries = [
  {
    icon: Mountain,
    title: 'Noclegi, turystyka i uzdrowiska',
    text: 'Pensjonaty w górach i nad morzem, agroturystyki i uzdrowiska. Strony ze zdjęciami, cennikiem i zapytaniem o termin, czytelne na telefonie gościa, który szuka noclegu w drodze.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restauracje, kawiarnie i catering',
    text: 'Menu na stronie, mapa, godziny otwarcia i rezerwacja stolika. Tak, żeby ktoś, kto wpisuje „obiad Kraków” albo „pizza Gdynia”, od razu znalazł to, czego szuka.',
  },
  {
    icon: Stethoscope,
    title: 'Gabinety i specjaliści zdrowia',
    text: 'Stomatolodzy, fizjoterapeuci, weterynarze, kosmetolodzy. Strona, która buduje zaufanie: zespół, czytelny cennik usług, dojazd i zapisy online.',
  },
  {
    icon: HardHat,
    title: 'Budowlanka, kamień i instalacje',
    text: 'Wykonawcom, firmom wykończeniowym i instalatorom robimy strony z galerią realizacji, zakresem usług i obszarem działania.',
  },
  {
    icon: Apple,
    title: 'Sady i producenci żywności',
    text: 'Gospodarstwom, sadownikom, grupom producenckim i przetwórniom robimy strony z ofertą dla hurtowych odbiorców, także w drugim języku.',
  },
  {
    icon: Store,
    title: 'Sklepy, warsztaty i usługi',
    text: 'Firmy, które dziś żyją z poleceń, a chcą, żeby telefon dzwonił także z Google. Prosta strona z cennikiem, godzinami otwarcia i przyciskiem „Zadzwoń”.',
  },
];

const LocalIndustries = () => (
  <section id="branze" className="section" aria-labelledby="local-title">
    <div className="container">
      <div className="head">
        <h2 id="local-title">{nb('Dla kogo budujemy strony w całej Polsce')}</h2>
        <p className="lead">
          {nb('Najczęściej dla lokalnych firm, które mają dobrą usługę, ale w internecie przegrywają z konkurencją z tej samej ulicy. Pracujemy zdalnie, więc miasto nie ma znaczenia.')}
        </p>
      </div>

      <ul className="local-grid">
        {industries.map(({ icon: Icon, title, text }) => (
          <li key={title} className="local-card">
            <span className="local-card__icon" aria-hidden="true">
              <Icon size={30} strokeWidth={1.75} />
            </span>
            <h3>{nb(title)}</h3>
            <p>{nb(text)}</p>
          </li>
        ))}
      </ul>

    </div>
  </section>
);

export default LocalIndustries;
