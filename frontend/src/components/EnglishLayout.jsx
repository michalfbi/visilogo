import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { HAS_TRACKING, openConsentSettings } from '../lib/consent';
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, GOOGLE_PROFILE_URL, LINKEDIN_URL, PHONE_HREF } from '../lib/site';

/*
 * Header, footer and call bar for the English pages (/en and everything under it).
 * Kept apart from Layout.jsx because the English site is a handful of pages, not a mirror of the Polish one.
 */
const PHONE_INTL = '+48 727 705 664';

const LINKS = [
  { to: '/en', name: 'Website repair' },
  { to: '/en/guides', name: 'Guides' },
];

const CTA = { to: '/en#contact', label: 'Describe the problem' };

const EnglishLayout = ({ children }) => {
  const { pathname, hash } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const current = pathname.replace(/\/$/, '');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflowY = isMenuOpen ? 'hidden' : '';
    const handleKey = (event) => event.key === 'Escape' && setIsMenuOpen(false);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflowY = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [isMenuOpen]);

  useEffect(() => setIsMenuOpen(false), [pathname, hash]);

  return (
    <div className="site">
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>

      <header className="nav proof" data-scrolled={isScrolled || isMenuOpen ? 'true' : 'false'}>
        <div className="container nav__inner">
          <Link to="/en" className="wordmark" aria-label="VisiLogo, English home page">
            VisiLogo
          </Link>
          <nav aria-label="Main">
            <ul className="nav__links">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="nav__link" aria-current={current === link.to ? 'page' : undefined}>
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/" className="nav__link" hrefLang="pl" lang="pl">
                  Polski
                </Link>
              </li>
            </ul>
          </nav>
          <div className="nav__actions">
            <Link to={CTA.to} className="btn btn--sm btn--primary nav__cta">
              {CTA.label}
            </Link>
            <button
              type="button"
              className="btn btn--sm nav__burger"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              Menu
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div id="mobile-menu" className="drawer">
          <div className="container">
            <ul className="drawer__list">
              {[...LINKS, { to: '/', name: 'Polski' }].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={() => setIsMenuOpen(false)}>
                    {link.name}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="drawer__actions">
              <Link to={CTA.to} onClick={() => setIsMenuOpen(false)} className="btn btn--primary btn--block">
                {CTA.label}
              </Link>
            </div>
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
            <nav className="footer__col" aria-labelledby="fe-more">
              <h2 id="fe-more">In English</h2>
              {LINKS.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.name}
                </Link>
              ))}
            </nav>
            <nav className="footer__col" aria-labelledby="fe-pl">
              <h2 id="fe-pl">In Polish</h2>
              <Link to="/" hrefLang="pl">Polish home page</Link>
              <Link to="/realizacje" hrefLang="pl">Our work</Link>
              <Link to="/polityka-prywatnosci" hrefLang="pl">Privacy policy</Link>
              <Link to="/regulamin" hrefLang="pl">Terms</Link>
            </nav>
            <div className="footer__col">
              <h2>Contact</h2>
              <p className="footer__place">VisiLogo, Kielce, Poland</p>
              <a href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
              <a href={PHONE_HREF}>{`tel. ${PHONE_INTL}`}</a>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                Google reviews
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                Michał Pakuła on LinkedIn
              </a>
            </div>
          </div>
          <div className="footer__legal label">
            <span suppressHydrationWarning>{`© ${new Date().getFullYear()} VisiLogo, Kielce, Poland`}</span>
            {HAS_TRACKING && (
              <span className="footer__legal-links">
                <button type="button" className="footer__cookie" onClick={openConsentSettings}>
                  Cookie settings
                </button>
              </span>
            )}
          </div>
        </div>
      </footer>

      <div className="callbar" role="navigation" aria-label="Quick contact">
        <a href={CONTACT_EMAIL_HREF} className="btn">
          <Mail size={18} aria-hidden="true" />
          Email
        </a>
        <Link to={CTA.to} className="btn btn--primary">
          {CTA.label}
        </Link>
      </div>
    </div>
  );
};

export default EnglishLayout;
