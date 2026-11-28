import React from 'react';
import { Phone } from 'lucide-react';
import { nb } from '../lib/typo';
import { LINKEDIN_URL, PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const highlights = [
  ['Z Kielc', 'baza w Kielcach, klienci z całego świętokrzyskiego'],
  ['Na żywo', 'pierwsze spotkanie u Ciebie w firmie jest bezpłatne, w całym województwie'],
  ['Na piśmie', 'zakres, termin i cena ustalone przed startem prac'],
];

const Founder = () => (
  <section id="founder" className="section section--l" aria-labelledby="founder-title">
    <div className="container founder">
      <figure className="portrait">
        <div className="portrait__frame">
          <picture>
            <source srcSet="/michal-960.webp" type="image/webp" />
            <img src="/michal-960.jpg" alt="Michał Pakuła, założyciel VisiLogo" width="960" height="1439" loading="lazy" decoding="async" />
          </picture>
        </div>
        <figcaption className="label">Michał Pakuła, założyciel VisiLogo</figcaption>
      </figure>

      <div className="founder__text">
        <h2 id="founder-title">{nb('Jedna osoba do kontaktu, od wyceny do startu')}</h2>
        <p>{nb('VisiLogo prowadzi Michał Pakuła. Pracujemy z Kielc dla firm z całego województwa świętokrzyskiego i rozmawiamy tak, jak rozmawia się z kimś z sąsiedztwa: konkretnie, bez żargonu i bez znikania po wystawieniu faktury.')}</p>
        <p>{nb('Wiemy, że pensjonat pod Łysicą żyje z weekendów i ferii, gabinet w Ostrowcu z Map Google, a firma budowlana z Jędrzejowa z poleceń, które trzeba przenieść do internetu. Dlatego stronę układamy pod Twoje miasto i Twoich klientów, a nie pod całą Polskę.')}</p>
        <blockquote className="founder__quote">{nb('Marka ma wyglądać premium, ale przede wszystkim pomagać sprzedawać.')}</blockquote>
        <dl className="facts">
          {highlights.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <div className="actions">
          <a href={PHONE_HREF} className="btn">
            <Phone size={18} aria-hidden="true" />
            {`Zadzwoń: ${PHONE_DISPLAY}`}
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link" style={{ alignSelf: 'center' }}>
            Michał Pakuła na LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Founder;
