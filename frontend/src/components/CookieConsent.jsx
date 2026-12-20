import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { nb } from '../lib/typo';
import { getConsent, HAS_ADS, HAS_ANALYTICS, HAS_GOOGLE_ADS, HAS_META_PIXEL, HAS_TRACKING, isPrerender, onOpenConsentSettings, setConsent } from '../lib/consent';

/*
 * Cookie banner: a dark bar across the whole bottom of the page. Shown only when a measurement ID
 * is set in lib/site.js and the visitor has not chosen yet; "Ustawienia cookies" in the footer brings it back.
 * Agreeing and refusing are one click each and look the same weight. It is not a modal:
 * the page stays usable behind it, and nothing is measured until a choice is made.
 */
const AD_TOOLS = [HAS_GOOGLE_ADS && 'Google Ads', HAS_META_PIXEL && 'piksel Meta'].filter(Boolean).join(' i ');
const AD_PLACES = [HAS_GOOGLE_ADS && 'w Google', HAS_META_PIXEL && 'na Facebooku lub Instagramie'].filter(Boolean).join(' albo ');
const INTRO = [
  HAS_ANALYTICS && HAS_ADS && `Chcemy wiedzieć, ile osób odwiedza stronę i które reklamy działają. Służą do tego Google Analytics i ${AD_TOOLS}, które zapisują pliki cookies.`,
  HAS_ANALYTICS && !HAS_ADS && 'Chcemy wiedzieć, ile osób odwiedza stronę i co na niej czyta. Służy do tego Google Analytics, który zapisuje pliki cookies.',
  !HAS_ANALYTICS && HAS_ADS && `Chcemy wiedzieć, które reklamy ${AD_PLACES} działają. Służy do tego ${AD_TOOLS}, które zapisują pliki cookies.`,
].find(Boolean);

const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const panelRef = useRef(null);
  const reopened = useRef(false);

  // Decided after mount, so the prerendered HTML never contains the banner.
  useEffect(() => {
    if (!HAS_TRACKING || isPrerender()) return undefined;
    if (!getConsent().decided) setOpen(true);
    return onOpenConsentSettings(() => {
      const saved = getConsent();
      setAnalytics(saved.analytics);
      setAds(saved.ads);
      setCustom(true);
      reopened.current = true;
      setOpen(true);
    });
  }, []);

  // Opened from the footer link: move focus to the panel. On a first visit focus stays where it was.
  useEffect(() => {
    if (open && reopened.current) {
      reopened.current = false;
      panelRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  const decide = (choice) => {
    setConsent(choice);
    setOpen(false);
    setCustom(false);
  };

  const refuse = (
    <button type="button" className="btn btn--on-ink" onClick={() => decide({ analytics: false, ads: false })}>
      Nie zgadzam się
    </button>
  );

  return (
    <section className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-title" tabIndex={-1} ref={panelRef}>
      <div className="cookie__inner">
        <div className="cookie__copy">
          <h2 id="cookie-title" className="cookie__title">Pliki cookies</h2>
          <p className="cookie__text">
            {nb(`${INTRO} Włączymy je tylko za Twoją zgodą. `)}
            <Link className="link" to="/polityka-prywatnosci">
              Szczegóły
            </Link>
          </p>

          {custom && (
            <div className="cookie__choices">
              {HAS_ANALYTICS && (
                <label className="check">
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                  <span>
                    <strong>Statystyka odwiedzin</strong>
                    {nb(' (Google Analytics): ile osób odwiedza stronę i skąd przychodzi.')}
                  </span>
                </label>
              )}
              {HAS_ADS && (
                <label className="check">
                  <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
                  <span>
                    <strong>Skuteczność reklam</strong>
                    {nb(` (${AD_TOOLS}): która reklama ${AD_PLACES} przyniosła zapytanie.`)}
                  </span>
                </label>
              )}
            </div>
          )}

          {!custom && HAS_ANALYTICS && HAS_ADS && (
            <button type="button" className="link cookie__more" onClick={() => setCustom(true)}>
              Wybierz, na co się zgadzasz
            </button>
          )}
        </div>

        <div className="cookie__actions">
          {refuse}
          {custom ? (
            <button type="button" className="btn btn--primary" onClick={() => decide({ analytics, ads })}>
              Zapisz wybór
            </button>
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => decide({ analytics: true, ads: true })}>
              Zgadzam się
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default CookieConsent;
