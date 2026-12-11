import React from 'react';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Services from '../components/Services';
import RecentWorks from '../components/RecentWorks';
import AuditTeaser from '../components/AuditTeaser';
import Reviews from '../components/Reviews';
import LocalIndustries from '../components/LocalIndustries';
import Process from '../components/Process';
import SpeedProof from '../components/SpeedProof';
import Founder from '../components/Founder';
import FacebookFeed from '../components/FacebookFeed';
import Pricing from '../components/Pricing';
import SocialCare from '../components/SocialCare';
import VideoPromo from '../components/VideoPromo';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import { homeFaqs } from '../data/faq';
import { socialPlans, socialSet } from '../data/offer';
import { businessSchema, faqSchema, serviceSchema } from '../lib/schema';

const socialSchema = serviceSchema({
  name: socialSet.title,
  description: socialSet.description,
  path: '/#social-media',
  plans: socialPlans,
});

const Home = () => (
  <>
    <Seo
      title="Strony internetowe i naprawa stron dla firm z całej Polski | VisiLogo"
      description="Strony internetowe dla firm z całej Polski od 1 900 zł netto, robione zdalnie. Naprawa stron od 290 zł, diagnoza bezpłatna. Wycena indywidualna w 24 h, termin na piśmie, opieka po starcie."
      path="/"
      jsonLd={[businessSchema, faqSchema(homeFaqs), socialSchema]}
    />
    <Hero />
    <Services />
    <AuditTeaser />
    <RecentWorks />
    <Reviews />
    <LocalIndustries />
    <Process />
    <Pricing />
    <SocialCare />
    <VideoPromo />
    <SpeedProof />
    <Founder />
    <FacebookFeed />
    <FAQ contactHref="#contact" />
    <Contact />
  </>
);

export default Home;
