import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/offer';
import { nb } from '../lib/typo';
import Art from './Art';

const PICTURE = { 'nowa-strona': 'new', naprawa: 'repair', odswiezenie: 'refresh', opieka: 'care' };

const Services = () => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="container services">
      <div className="services__head">
        <h2 id="services-title">{nb('Budujemy nowe strony i naprawiamy stare')}</h2>
        <p className="lead">{nb('Zajmujemy się tylko stronami internetowymi małych i średnich firm z całej Polski. Po starcie możemy też pilnować strony w ramach opieki.')}</p>
        <Link to="/cennik" className="link">
          Pełny cennik
        </Link>
      </div>

      <ol className="services__grid">
        {services.map((service) => (
          <li key={service.id} className="service">
            <Art name={PICTURE[service.id]} />
            <h3>{nb(service.title)}</h3>
            <p>{nb(service.description)}</p>
            <p className="service__gain">{nb(service.gain)}</p>
            <p className="service__price">
              <span>{service.price}</span>
              <Link to={service.href} className="link service__more">
                {service.cta}
              </Link>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Services;
