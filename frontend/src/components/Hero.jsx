import React from 'react';
import { ArrowUpRight, MapPin, Phone, Star } from 'lucide-react';
import { nb } from '../lib/typo';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, PHONE_DISPLAY, PHONE_HREF } from '../lib/site';
import HeroShowcase from './HeroShowcase';
import { Burst, Squiggle } from './Art';

/*
 * Hero: one dark, rounded panel. The art behind the copy is drawn here, not loaded:
 * a field of flowing lines that tighten towards the lower right, lit by the accent.
 */
const LINES = Array.from({ length: 22 }, (_, i) => {
  const y = 120 + i * 30;
  const a = 60 + i * 9;
  return `M -60 ${y} C 220 ${y - a}, 470 ${y + a * 0.9}, 720 ${y - 30} S 1060 ${y - a * 0.8}, 1280 ${y + 40}`;
});

const HeroArt = () => (
  <svg className="hero__art" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.45" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="0.8" className="hero__art-stop" stopOpacity="0.95" />
        <stop offset="1" className="hero__art-stop" stopOpacity="0.15" />
      </linearGradient>
    </defs>
    {LINES.map((d, i) => (
      <path key={d} d={d} fill="none" stroke="url(#hero-line)" strokeWidth={i % 4 === 0 ? 1.6 : 0.9} opacity={0.18 + (i / LINES.length) * 0.5} />
    ))}
  </svg>
);

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero__panel">
      <HeroArt />
      <div className="container hero__inner">
        <p className="hero__place">
          <MapPin size={16} aria-hidden="true" />
          Kielce i całe świętokrzyskie
        </p>
        <h1 id="hero-title">{nb('Strony internetowe i naprawa stron dla firm z Kielc i świętokrzyskiego')}</h1>
        <p className="hero__lead">
          {nb('Budujemy nowe strony firmowe od 1 900 zł netto i naprawiamy te, które działają wolno, źle wyglądają na telefonie albo nie przynoszą zapytań. Cenę i termin znasz przed startem.')}
        </p>
        <div className="actions">
          <a href="#contact" className="btn btn--primary">
            Zamów bezpłatną wycenę
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href={PHONE_HREF} className="btn">
            <Phone size={18} aria-hidden="true" />
            {`Zadzwoń: ${PHONE_DISPLAY}`}
          </a>
        </div>
        <ul className="hero__trust">
          <li>
            <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              <Star size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              {`${GOOGLE_RATING.value} w Google, ${GOOGLE_RATING.count} opinii`}
            </a>
          </li>
          <li>Diagnoza strony bezpłatnie</li>
          <li>Odpowiedź w 1 dzień roboczy</li>
        </ul>
      </div>
      <HeroShowcase />
      <Burst className="hero__burst" />
      <Squiggle className="hero__squiggle" />
    </div>
  </section>
);

export default Hero;
