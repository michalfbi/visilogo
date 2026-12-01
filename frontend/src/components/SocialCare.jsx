import React from 'react';
import { PlanSet } from './Pricing';
import { Head } from './studio/ui';
import { socialSet } from '../data/offer';

/* Home page: monthly care for a company's Facebook and Instagram, three plans from data/offer.js. */
const SocialCare = () => (
  <section id="social-media" className="section section--band" aria-labelledby="social-care-title">
    <div className="container">
      <Head id="social-care-title" title={socialSet.title} lead={socialSet.description} />
      <PlanSet set={socialSet} />
    </div>
  </section>
);

export default SocialCare;
