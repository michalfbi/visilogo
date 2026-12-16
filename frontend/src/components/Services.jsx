import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data/offer';
import { nb } from '../lib/typo';
import Art from './Art';

const PICTURE = { 'nowa-strona': 'new', naprawa: 'repair', odswiezenie: 'refresh', opieka: 'care' };

const Services = () => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="container services">
      <div className="services__head">
        <h2 id="services-title">{nb('Robimy strony. Nowe i te do naprawy.')}</h2>
        <p className="lead">{nb('Nie zajmujemy się wszystkim naraz. Budujemy strony internetowe dla małych i średnich firm z całej Polski, naprawiamy te, które zawodzą, i pilnujemy ich po starcie.')}</p>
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
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Services;
