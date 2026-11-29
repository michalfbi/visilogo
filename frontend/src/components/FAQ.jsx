import React from 'react';
import { homeFaqs } from '../data/faq';
import { nb } from '../lib/typo';
import Art from './Art';

const FAQ = ({
  faqs = homeFaqs,
  title = 'Pytania, które słyszymy najczęściej',
  intro = 'Ceny, terminy, naprawy i to, co dzieje się ze stroną po starcie.',
  contactHref = '/#contact',
}) => (
  <section id="faq" className="section" aria-labelledby="faq-title">
    <div className="container faq">
      <div className="faq__head">
        <h2 id="faq-title">{nb(title)}</h2>
        <p className="ink-2">{nb(intro)}</p>
        <p className="ink-2">
          {'Nie ma tu Twojego pytania? '}
          <a className="link" href={contactHref}>
            Zadaj je bezpośrednio
          </a>
        </p>
        <Art name="question" />
      </div>
      <ul className="faq__list">
        {faqs.map((faq, index) => (
          <li key={faq.question}>
            <details open={index === 0}>
              <summary>
                {nb(faq.question)}
                <span className="index__sign" aria-hidden="true" />
              </summary>
              <p>{nb(faq.answer)}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default FAQ;
