import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { works } from '../data/works';
import { nb } from '../lib/typo';

/* Home page strip: three finished sites, each card leads to its section on /realizacje. */
const RecentWorks = () => (
  <section id="realizacje" className="section section--band recent" aria-labelledby="recent-title">
    <div className="container">
      <div className="head">
        <h2 id="recent-title">Ostatnie realizacje</h2>
        <p className="lead">{nb('Trzy strony, które możesz otworzyć i sprawdzić sam. Przy każdej pokazujemy, co działa na niej najlepiej.')}</p>
      </div>

      <ul className="recent__grid">
        {works.map((work) => (
          <li key={work.id}>
            <Link to={`/realizacje#${work.id}`} className="recent__card">
              <span className="recent__shot">
                <img src={work.thumb.src} width={work.thumb.width} height={work.thumb.height} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="recent__text">
                <span className="recent__tag">{work.tag}</span>
                <strong>{work.name}</strong>
                <span className="recent__more">
                  Zobacz realizację
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="section-foot">
        <Link to="/realizacje" className="btn">
          Wszystkie realizacje
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default RecentWorks;
