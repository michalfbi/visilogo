import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { VIDEO_PATH } from '../pages/VideoPage';

/*
 * A small floating phone that invites visitors to /filmy-na-social-media (asked for by Michał, 7.12.2026).
 * Rules: never in the prerendered HTML, never while the cookie banner is open, only once the visitor has scrolled
 * past the first screen (or after 25 s), so it never covers the hero buttons;
 * one close remembered for 7 days (a visit to the video page hides it for 30), not on order and legal pages.
 * On phones it is a slim strip above the call bar, so it covers no content buttons.
 */
const KEY = 'vl-teaser-hidden-until';
const DAY = 24 * 60 * 60 * 1000;
// English pages have no video offer. Guides end with their own form, and the strip would cover the steps people follow on a phone.
// /pogotowie-stron (Google Ads) and /strona-za-999 (promotion) are landing pages: nothing there may lead away from their form.
const SKIP = [/^\/en(\/|$)/, /^\/blog\/./, /^\/pogotowie-stron/, /^\/strona-za-999/, /^\/zamowienie\//, /^\/polityka-prywatnosci/, new RegExp(`^${VIDEO_PATH}`)];

const hiddenUntil = () => {
  try {
    return Number(window.localStorage.getItem(KEY)) || 0;
  } catch (e) {
    return 0;
  }
};

const hideFor = (days) => {
  try {
    window.localStorage.setItem(KEY, String(Date.now() + days * DAY));
  } catch (e) {
    /* private mode: it just comes back next visit */
  }
};

const VideoTeaser = () => {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const video = useRef(null);
  const skipped = SKIP.some((re) => re.test(pathname));

  useEffect(() => {
    if (skipped || navigator.userAgent === 'ReactSnap' || hiddenUntil() > Date.now()) {
      setShow(false);
      return undefined;
    }
    let ready = false;
    let timer = 0;
    const tryShow = () => {
      if (!ready || document.querySelector('.cookie')) return;
      // Not while the home page video band is on screen: it already says the same thing.
      const band = document.querySelector('.vpromo');
      if (band) {
        const r = band.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return;
      }
      setShow(true);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY > window.innerHeight * 0.9) {
        ready = true;
        tryShow();
      }
    };
    const delay = setTimeout(() => {
      ready = true;
      tryShow();
    }, 25000);
    // The cookie banner has the bottom of the screen first; check again once a second until it is gone.
    timer = setInterval(tryShow, 1000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(delay);
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname, skipped]);

  useEffect(() => {
    const v = video.current;
    if (!show || !v) return;
    v.muted = true;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
  }, [show]);

  if (!show || skipped) return null;

  const close = () => {
    hideFor(7);
    setLeaving(true);
    setTimeout(() => setShow(false), 280);
  };

  return (
    <aside className={`teaser${leaving ? ' is-leaving' : ''}`} aria-label="Nowa usługa: filmy na social media">
      <Link to={VIDEO_PATH} className="teaser__link" onClick={() => hideFor(30)}>
        <span className="teaser__phone" aria-hidden="true">
          <video ref={video} src="/media/filmy/f-site.mp4" poster="/media/filmy/f-site.jpg" muted loop playsInline preload="none" />
          <span className="teaser__rec"><i />REC</span>
        </span>
        <span className="teaser__copy">
          <span className="teaser__kicker">Nowość w VisiLogo</span>
          <strong className="teaser__title">Nie masz czasu na TikToka?</strong>
          <span className="teaser__text">Nagramy, zmontujemy i opublikujemy rolki za Ciebie. Od 390 zł netto miesięcznie.</span>
          <span className="teaser__go">
            Zobacz filmy <span aria-hidden="true">→</span>
          </span>
        </span>
      </Link>
      <button type="button" className="teaser__close" onClick={close} aria-label="Zamknij zaproszenie">
        <span aria-hidden="true">×</span>
      </button>
    </aside>
  );
};

export default VideoTeaser;
