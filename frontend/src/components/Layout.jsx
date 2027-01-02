import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Gauge, Bot, Crosshair, Eye, Menu, Phone, QrCode, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import EnglishLayout from './EnglishLayout';
import VideoTeaser from './VideoTeaser';
import { nb } from '../lib/typo';
import { HAS_TRACKING, openConsentSettings } from '../lib/consent';
import { FACEBOOK_URL, GOOGLE_PROFILE_URL, LINKEDIN_URL, PHONE_DISPLAY, PHONE_HREF } from '../lib/site';

const NAV_LINKS = [
  { name: 'Strony WWW', to: '/strony-internetowe' },
  { name: 'Naprawa stron', to: '/naprawa-stron-internetowych' },
  { name: 'Opieka', to: '/opieka-nad-strona' },
  { name: 'Realizacje', to: '/realizacje' },
  { name: 'Cennik', to: '/cennik' },
  { name: 'Proces', to: '/proces' },
];

const TOOL_LINKS = [
  { to: '/pojedynek', title: 'Test szybkości strony', subtitle: 'Twoja strona na tle konkurenta, dane z Google', icon: Gauge },
  { to: '/baza-promptow', title: 'Baza promptów AI', subtitle: 'Prompty do wizytówki Google, strony i postów', icon: Bot },
  { to: '/generator-qr', title: 'Generator QR', subtitle: 'Darmowe kody do druku', icon: QrCode },
  { to: '/skaner', title: 'Skaner linków', subtitle: 'Jak wygląda Twój link po udostępnieniu', icon: Eye },
  { to: '/szpieg-reklam', title: 'Szpieg reklam', subtitle: 'Reklamy, które puszcza konkurencja', icon: Crosshair },
];

// Pages that bring their own header and footer and look like a separate site (each links back home).
const STANDALONE_PATHS = ['/filmy-na-social-media', '/filmy-dla-nieruchomosci'];

const LANDING_CTA = {
  '/pogotowie-stron': { to: '/pogotowie-stron#zgloszenie', label: 'Zgłoś awarię' },
  '/strona-za-999': { to: '/strona-za-999#zgloszenie', label: 'Zapytaj o stronę' },
};

const Layout = ({ children }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const toolsMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflowY = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflowY = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsToolsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!toolsMenuRef.current?.contains(event.target)) {
        setIsToolsOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setIsToolsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Landing pages keep their visitors on the page: every "quote" button goes to the page's own form.
  const cta = LANDING_CTA[location.pathname.replace(/\/$/, '')] || { to: '/#contact', label: 'Wycena w 24 h' };
  const isCurrent = (to) => location.pathname.replace(/\/$/, '') === to;

  if (/^\/en(\/|$)/.test(location.pathname)) return <EnglishLayout>{children}</EnglishLayout>;

  if (STANDALONE_PATHS.includes(location.pathname.replace(/\/$/, ''))) {
    return (
      <div className="site site--standalone">
        <main id="main">{children}</main>
      </div>
    );
  }

  return (
    <div className="site">
      <a className="visually-hidden" href="#main">
        Przejdź do treści
      </a>

      <header className="nav proof" data-scrolled={isScrolled || isMobileMenuOpen ? 'true' : 'false'}>
        <div className="container nav__inner">
          <Link to="/" className="wordmark" aria-label="VisiLogo, strona główna">
            VisiLogo
          </Link>

          <nav aria-label="Główna">
            <ul className="nav__links">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="nav__link" aria-current={isCurrent(link.to) ? 'page' : undefined}>
                    {link.name}
                  </Link>
                </li>
              ))}
              <li
                ref={toolsMenuRef}
                style={{ position: 'relative' }}
                onMouseEnter={() => setIsToolsOpen(true)}
                onMouseLeave={() => setIsToolsOpen(false)}
              >
                <button
                  type="button"
                  className="nav__link"
                  aria-expanded={isToolsOpen}
                  aria-controls="tools-menu"
                  onClick={() => setIsToolsOpen((prev) => !prev)}
                >
                  Narzędzia
                  <ChevronDown size={16} aria-hidden="true" />
                </button>

                {isToolsOpen && (
                  <div id="tools-menu" className="menu">
                    {TOOL_LINKS.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link key={tool.to} to={tool.to} onClick={() => setIsToolsOpen(false)}>
                          <Icon size={18} aria-hidden="true" />
                          <strong>{tool.title}</strong>
                          <span>{tool.subtitle}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </li>
            </ul>
          </nav>

          <div className="nav__actions">
            <a href={PHONE_HREF} className="nav__phone" aria-label={`Zadzwoń: ${PHONE_DISPLAY}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <Link to={cta.to} className="btn btn--sm btn--primary nav__cta">
              {cta.label}
            </Link>
            <button
              type="button"
              className="btn btn--sm nav__burger"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              Menu
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="drawer">
          <div className="container">
            <ul className="drawer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={() => setIsMobileMenuOpen(false)}>
                    {link.name}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)}>
                  Poradnik
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <div className="drawer__actions">
              <a href={PHONE_HREF} className="btn btn--block">
                <Phone size={18} aria-hidden="true" />
                {`Zadzwoń: ${PHONE_DISPLAY}`}
              </a>
              <Link to={cta.to} onClick={() => setIsMobileMenuOpen(false)} className="btn btn--primary btn--block">
                {cta.label}
              </Link>
            </div>

            <p className="label drawer__tools">Darmowe narzędzia</p>
            <ul className="drawer__list drawer__tools" style={{ marginTop: 'var(--space-sm)' }}>
              {TOOL_LINKS.map((tool) => (
                <li key={tool.to}>
                  <Link to={tool.to} onClick={() => setIsMobileMenuOpen(false)}>
                    {tool.title}
                    <span>{tool.subtitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <main id="main">{children}</main>

      <footer className="footer proof">
        <div className="container">
          <p className="footer__mast" aria-hidden="true">
            VisiLogo
          </p>

          <div className="footer__cols">
            <nav className="footer__col" aria-labelledby="f-offer">
              <h2 id="f-offer">Oferta</h2>
              {NAV_LINKS.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.name}
                </Link>
              ))}
              <Link to="/#social-media">Social media</Link>
              <Link to="/filmy-na-social-media">Filmy na social media</Link>
              <Link to="/filmy-dla-nieruchomosci">Filmy dla nieruchomości</Link>
              <Link to="/strony-dla-detailingu-i-warsztatow">Strony dla detailingu i warsztatów</Link>
            </nav>
            <nav className="footer__col" aria-labelledby="f-tools">
              <h2 id="f-tools">Darmowe narzędzia</h2>
              {TOOL_LINKS.map((tool) => (
                <Link key={tool.to} to={tool.to}>
                  {tool.title}
                </Link>
              ))}
            </nav>
            <nav className="footer__col" aria-labelledby="f-more">
              <h2 id="f-more">Wiedza i zasady</h2>
              <Link to="/blog">Poradnik</Link>
              <Link to="/#faq">Pytania i odpowiedzi</Link>
              <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
              <Link to="/regulamin">Regulamin</Link>
              <Link to="/dla-agencji">Dla agencji</Link>
              <Link to="/en" hrefLang="en" lang="en">
                English
              </Link>
            </nav>
            <div className="footer__col">
              <h2>Kontakt</h2>
              <p className="footer__place">VisiLogo, Kielce, województwo świętokrzyskie</p>
              <a href={PHONE_HREF}>{`tel. ${PHONE_DISPLAY}`}</a>
              <Link to="/#contact">Wycena indywidualna w 24 h</Link>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                Opinie w Google
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                VisiLogo na Facebooku
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                Michał Pakuła na LinkedIn
              </a>
            </div>
          </div>

          <p className="footer__area">
            {nb('Budujemy i naprawiamy strony zdalnie dla firm z całej Polski. W województwie świętokrzyskim możemy też spotkać się na miejscu: ')}
            <Link to="/strony-internetowe-kielce">strony internetowe Kielce</Link>.
          </p>

          <div className="footer__legal label">
            <span suppressHydrationWarning>{`© ${new Date().getFullYear()} VisiLogo, Kielce. Wszystkie prawa zastrzeżone.`}</span>
            <span className="footer__legal-links">
              {HAS_TRACKING && (
                <button type="button" className="footer__cookie" onClick={openConsentSettings}>
                  Ustawienia cookies
                </button>
              )}
              <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
              <Link to="/regulamin">Regulamin</Link>
            </span>
          </div>
        </div>
      </footer>

      <VideoTeaser />

      <div className="callbar" role="navigation" aria-label="Szybki kontakt">
        <a href={PHONE_HREF} className="btn">
          <Phone size={18} aria-hidden="true" />
          Zadzwoń
        </a>
        <Link to={cta.to} className="btn btn--primary">
          {cta.label}
        </Link>
      </div>
    </div>
  );
};

export default Layout;
