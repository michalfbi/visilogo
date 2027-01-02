import React, { useEffect } from 'react';
import { armPage } from './lib/motion';
import { trackPageView } from './lib/tracking';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import SitesPage from './pages/SitesPage';
import RepairPage from './pages/RepairPage';
import PromoPage, { PROMO_PATH } from './pages/PromoPage';
import AgencyPage, { AGENCY_PATH } from './pages/AgencyPage';
import RescuePage from './pages/RescuePage';
import CarePage from './pages/CarePage';
import PricingPage from './pages/PricingPage';
import ProcessPage from './pages/ProcessPage';
import WorksPage from './pages/WorksPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFound from './pages/NotFound';
import Duel from './components/Duel';
import SocialScanner from './components/SocialScanner';
import AdsSpy from './components/AdsSpy';
import QrGenerator from './components/QrGenerator';
import AIPromptLibrary from './components/AIPromptLibrary';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import Checkout from './pages/Checkout';
import VideoPage, { VIDEO_PATH } from './pages/VideoPage';
import PropertyFilmPage, { PROPERTY_FILM_PATH } from './pages/PropertyFilmPage';
import DetailingPage, { DETAILING_PATH } from './pages/DetailingPage';
import AuditPage, { AuditAutoPage, AuditDentalPage, AuditLocalPage } from './pages/AuditPage';
import AuditReportPage from './pages/AuditReportPage';
import EnglishHome from './pages/EnglishHome';
import EnglishGuide, { EnglishGuides } from './pages/EnglishGuides';

const SitesKielce = () => <SitesPage variant="kielce" />;


const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: [0.7, 0, 0.84, 0] } },
};

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait for the route transition, then land the section under the sticky nav.
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          const y = element.getBoundingClientRect().top + window.pageYOffset - 88;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 260);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
};

/* Tells the Meta Pixel about page changes (a no-op until the visitor agrees to it). */
const RouteTracker = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    trackPageView();
  }, [pathname, search]);

  return null;
};

const RoutedPage = ({ children, routeKey }) => {
  // Scroll reveals and the hero glow start once the page is in the document.
  useEffect(() => armPage(), []);

  return (
    <motion.div key={routeKey} variants={pageTransition} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
};

const ROUTES = [
  ['/', Home],
  ['/strony-internetowe', SitesPage],
  ['/strony-internetowe-kielce', SitesKielce],
  [DETAILING_PATH, DetailingPage],
  ['/naprawa-stron-internetowych', RepairPage],
  ['/pogotowie-stron', RescuePage],
  [PROMO_PATH, PromoPage],
  [AGENCY_PATH, AgencyPage],
  ['/opieka-nad-strona', CarePage],
  ['/cennik', PricingPage],
  ['/proces', ProcessPage],
  ['/realizacje', WorksPage],
  [VIDEO_PATH, VideoPage],
  [PROPERTY_FILM_PATH, PropertyFilmPage],
  ['/blog', Blog],
  ['/blog/:slug', BlogPost],
  ['/zamowienie/:planId', Checkout],
  ['/audyt-strony', AuditPage],
  ['/audyt-strony/gabinety-stomatologiczne', AuditDentalPage],
  ['/audyt-strony/warsztaty-samochodowe', AuditAutoPage],
  ['/audyt-strony/uslugi-lokalne', AuditLocalPage],
  ['/raport-audytu', AuditReportPage],
  ['/pojedynek', Duel],
  ['/skaner', SocialScanner],
  ['/szpieg-reklam', AdsSpy],
  ['/generator-qr', QrGenerator],
  ['/baza-promptow', AIPromptLibrary],
  ['/polityka-prywatnosci', PrivacyPage],
  ['/regulamin', TermsPage],
  ['/en', EnglishHome],
  ['/en/guides', EnglishGuides],
  ['/en/guides/:slug', EnglishGuide],
  ['*', NotFound],
];

const AnimatedRoutes = () => {
  const location = useLocation();
  // The key ignores the hash, so jumping to a section does not replay the page transition.
  const routeKey = `${location.pathname}${location.search}`;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={routeKey}>
        {ROUTES.map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={
              <RoutedPage routeKey={routeKey}>
                <Page />
              </RoutedPage>
            }
          />
        ))}
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollManager />
        <RouteTracker />
        <Layout>
          {/* No Suspense or lazy routes here: the prerendered HTML has no Suspense markers, so they would break hydration. */}
          <AnimatedRoutes />
        </Layout>
        <CookieConsent />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
