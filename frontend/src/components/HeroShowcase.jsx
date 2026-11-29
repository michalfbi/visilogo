import React from 'react';
import { Phone } from 'lucide-react';
import { PAGESPEED } from '../lib/site';

/*
 * Hero showcase: what the studio sells, drawn in code instead of a stock photo.
 * A browser window and a phone with a small example site, a speed gauge and a lead toast.
 * Purely decorative (aria-hidden): the names inside are placeholders, not a client project.
 * The gauge shows this site's own measured PageSpeed performance score.
 */
const SPEED = PAGESPEED.scores[0][1];

const HeroShowcase = () => (
  <div className="show" aria-hidden="true">
    <div className="show__stage">
      <div className="show__browser">
        <div className="show__bar">
          <i />
          <i />
          <i />
          <span className="show__url">twojafirma.pl</span>
        </div>
        <div className="show__page">
          <div className="show__nav">
            <strong className="show__brand">Twoja firma</strong>
            <span />
            <span />
            <span />
            <b className="show__pill">Zadzwoń</b>
          </div>
          <div className="show__main">
            <div className="show__copy">
              <p className="show__h">Nagłówek, który mówi, co robisz</p>
              <div className="show__lines">
                <span />
                <span />
              </div>
              <div className="show__btns">
                <b className="show__pill">Bezpłatna wycena</b>
                <i>Oferta</i>
              </div>
            </div>
            <div className="show__img" />
          </div>
          <div className="show__cards">
            <div>
              <span />
              <span />
            </div>
            <div>
              <span />
              <span />
            </div>
            <div>
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      <div className="show__phone">
        <div className="show__screen">
          <strong className="show__brand">Twoja firma</strong>
          <p className="show__h">Nagłówek, który mówi, co robisz</p>
          <div className="show__lines">
            <span />
            <span />
          </div>
          <b className="show__pill">Zadzwoń</b>
        </div>
      </div>

      <div className="show__chip show__chip--speed">
        <span className="show__gauge">
          <b>{SPEED}</b>
        </span>
        <span>
          <b>Wydajność</b>
          <small>ta strona w teście Google</small>
        </span>
      </div>

      <div className="show__chip show__chip--lead">
        <span className="show__dot">
          <Phone size={16} />
        </span>
        <span>
          <b>Nowe zapytanie</b>
          <small>ze strony, przed chwilą</small>
        </span>
      </div>

      <svg className="show__cursor" viewBox="0 0 24 24" focusable="false">
        <path d="M5 3l14 8-6.2 1.6L10 19z" fill="#0b0c10" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  </div>
);

export default HeroShowcase;
