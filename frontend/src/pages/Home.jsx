import React from 'react';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Services from '../components/Services';
import RecentWorks from '../components/RecentWorks';
import Reviews from '../components/Reviews';
import LocalIndustries from '../components/LocalIndustries';
import Process from '../components/Process';
import SpeedProof from '../components/SpeedProof';
import Founder from '../components/Founder';
import FacebookFeed from '../components/FacebookFeed';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import { homeFaqs } from '../data/faq';
import { businessSchema, faqSchema } from '../lib/schema';

const Home = () => (
  <>
    <Seo
      title="Strony internetowe Kielce i naprawa stron | VisiLogo"
      description="Strony internetowe dla firm z Kielc i świętokrzyskiego od 1 900 zł netto. Naprawa stron od 290 zł, diagnoza bezpłatna. Stała cena, termin na piśmie, opieka po starcie."
      path="/"
      jsonLd={[businessSchema, faqSchema(homeFaqs)]}
    />
    <Hero />
    <Services />
    <RecentWorks />
    <Reviews />
    <LocalIndustries />
    <Process />
    <Pricing />
    <SpeedProof />
    <Founder />
    <FacebookFeed />
    <FAQ contactHref="#contact" />
    <Contact />
  </>
);

export default Home;
