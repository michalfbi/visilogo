import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ConsentCheckbox from '../components/ConsentCheckbox';
import PrivacyNote from '../components/PrivacyNote';
import { crumbSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF, SITE_URL } from '../lib/site';
import { trackFilmPlay } from '../lib/tracking';
import { sendLead } from '../lib/leads';
import { nb } from '../lib/typo';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import '../styles/nieruchomosci.css';

/*
 * /filmy-dla-nieruchomosci: listing films made from an estate agency's own photos.
 * Asked for by Michał on 29.12.2026 ("w stylu premium nieruchomości"). A standalone page (Layout STANDALONE_PATHS).
 * Price decided by him on 29.12.2026: 199 zł a film; shown as "od", like every price on the site.
 * The flat is generated: photo and shot by AI, the opening walk is our own 3D scene (public/media/nieruchomosci). Never put an agency's photos here without its written consent.
 */
export const PROPERTY_FILM_PATH = '/filmy-dla-nieruchomosci';
const M = '/media/nieruchomosci';

const FACTS = [
  ['Długość', 'ok. 30 sekund'],
  ['Ujęcia', 'ok. 6, każde z innego zdjęcia'],
  ['Format', 'poziomy 16:9, na stronę oferty, YouTube i Facebooka'],
  ['Muzyka', 'w cenie'],
  ['Logo biura', 'w cenie'],
  ['Lektor', 'na życzenie, w cenie'],
  ['Poprawki', 'jedna runda w cenie'],
];

const STEPS = [
  { title: 'Wysyłasz zdjęcia', text: 'Te same, które trafiają do ogłoszenia. Najlepiej co najmniej sześć ostrych, poziomych kadrów. Nie potrzebujemy ekipy ani drugiej wizyty na miejscu.' },
  { title: 'Robimy ujęcia i montaż', text: 'Z każdego zdjęcia powstaje płynny przejazd kamery. Porównujemy go z oryginałem, a potem składamy film z muzyką i logo biura.' },
  { title: 'Sprawdzasz i publikujesz', text: 'Znasz tę nieruchomość, więc ostatnie słowo należy do Ciebie. Po poprawkach dostajesz gotowy plik do ogłoszenia.' },
];

const FAQS = [
  { q: 'Czy wystarczą zdjęcia z telefonu?', a: 'Tak, jeśli są ostre, jasne i poziome. Film nie poprawi ciemnego ani krzywego kadru, więc przed startem powiemy, których zdjęć lepiej nie używać.' },
  { q: 'Czy zrobicie też wersję pionową, na rolki?', a: 'Tak. Pionowy film wymaga osobnych ujęć, dlatego wyceniamy go oddzielnie.' },
  { q: 'Kto musi zgodzić się na użycie zdjęć?', a: 'Biuro potrzebuje prawa do przerabiania zdjęć i zgody właściciela nieruchomości. Prosimy o potwierdzenie przed rozpoczęciem pracy.' },
  { q: 'Czy pokażecie nasz film innym?', a: 'Tylko za Waszą zgodą. Bez niej film trafia wyłącznie do biura.' },
];

const Mark = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="15" fill="#16181f" />
    <path d="M9 16h11.6l8.9 22.6L38.4 16H50L35 49H24z" fill="#fff" />
    <circle cx="50.5" cy="43.5" r="5.5" fill="#ff7a1a" />
  </svg>
);

/* The sharpest file the screen can show, and no bigger: the width counts real pixels, so retina screens get more. */
const pickSize = (sizes, cssWidth) => {
  const need = cssWidth * Math.min(window.devicePixelRatio || 1, 2) * 0.8;
  return sizes.find((w) => w >= need) || sizes[sizes.length - 1];
};

// The prerendered HTML must show the first state of every control, or hydration breaks.
const PRERENDER = typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';

/* Before and after: the one photo, and the six-second shot made from it. The film runs only while it is on screen. */
const PhotoToFilm = () => {
  const video = useRef(null);
  const paused = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(() => {
    const v = video.current;
    if (v.ended) v.currentTime = 0;
    v.play().catch(() => {});
  }, []);

  useEffect(() => {
    const v = video.current;
    if (PRERENDER) return undefined;
    paused.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let wait = 0;
    let visible = false;
    const start = () => { if (visible && !paused.current) play(); };
    v.addEventListener('canplay', start, { once: true });
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      v.preload = 'auto';
      v.src = `${M}/salon-film-${pickSize([1280, 1920], v.offsetWidth)}.mp4`;
      near.disconnect();
    }, { rootMargin: '600px' });
    near.observe(v);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (v.readyState > 2) start();
      if (!visible) {
        clearTimeout(wait);
        v.pause();
      }
    }, { threshold: 0.4 });
    seen.observe(v);
    // The last frame stays for a moment, then the shot starts again.
    const again = () => {
      wait = setTimeout(start, 1600);
    };
    v.addEventListener('ended', again);
    return () => {
      near.disconnect();
      seen.disconnect();
      clearTimeout(wait);
      v.removeEventListener('ended', again);
      v.removeEventListener('canplay', start);
    };
  }, [play]);

  const toggle = () => {
    const v = video.current;
    trackFilmPlay('Nieruchomości: salon ze zdjęcia');
    paused.current = playing;
    if (playing) v.pause();
    else play();
  };

  return (
    <div className="pf-pair">
      <figure>
        <img src={`${M}/salon-foto-1920.jpg`} srcSet={`${M}/salon-foto-1280.jpg 1280w, ${M}/salon-foto-1920.jpg 1920w`} sizes="(max-width: 960px) 100vw, 50vw" width="1920" height="1080" loading="lazy" alt="Zdjęcie salonu z sofą, stolikiem i przeszklonym wyjściem na balkon, w głębi jadalnia i kuchnia" />
        <figcaption><b>Przed</b> jedno zdjęcie</figcaption>
      </figure>
      <figure>
        <div className="pf-pair__film">
          <video ref={video} poster={`${M}/salon-film-start.jpg`} width="1920" height="1080" muted playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="Film z tego samego zdjęcia: kamera płynie obok sofy w stronę jadalni" />
          <button type="button" onClick={toggle}>{playing ? 'Zatrzymaj' : 'Odtwórz'}</button>
        </div>
        <figcaption><b>Po</b> sześć sekund filmu</figcaption>
      </figure>
    </div>
  );
};

const LeadForm = () => {
  const [status, setStatus] = useState('idle');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const { isBot } = useSpamGuard();
  const busy = status === 'loading';

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (isBot(form)) {
      setStatus('success');
      return;
    }
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    const agency = form.agency.value.trim();
    const listing = form.listing.value.trim();
    if (!name || !contact) {
      setStatus('invalid');
      (name ? form.contact : form.name).focus();
      return;
    }
    const isEmail = contact.includes('@');
    setStatus('loading');
    try {
      await sendLead({
        // Same form_type as the other film page, so the lead takes the route that already works in Make.
        form_type: 'filmy',
        form_location: 'Podstrona filmy dla nieruchomości',
        usluga: 'filmy',
        need: 'Film ze zdjęć nieruchomości',
        name,
        phone: isEmail ? '' : contact,
        email: isEmail ? contact : '',
        branza: agency ? `nieruchomości: ${agency}` : 'nieruchomości',
        pakiet: 'Film ze zdjęć nieruchomości, od 199 zł',
        message: ['Usługa: film ze zdjęć nieruchomości', agency && `Biuro: ${agency}`, listing && `Ogłoszenie: ${listing}`].filter(Boolean).join('\n'),
        marketing_consent: marketingConsent,
        track_extra: { pakiet: 'nieruchomosci', value: 199, currency: 'PLN' },
      });
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="pf-form pf-form--done" role="status">
        <h3>Zgłoszenie wysłane</h3>
        <p>Dziękujemy. Odezwiemy się w ciągu jednego dnia roboczego i powiemy, które zdjęcia najlepiej nadają się do filmu.</p>
        <a className="pf-btn pf-btn--line" href={PHONE_HREF}>{`Zadzwoń: ${PHONE_DISPLAY}`}</a>
      </div>
    );
  }

  return (
    <form className="pf-form" onSubmit={submit} noValidate>
      {status === 'invalid' && <p className="pf-form__alert" role="alert">Podaj imię oraz telefon albo e-mail.</p>}
      {status === 'error' && <p className="pf-form__alert" role="alert">{`Nie udało się wysłać. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}</p>}
      <label className="pf-field">
        <span>Imię</span>
        <input name="name" type="text" autoComplete="name" required disabled={busy} />
      </label>
      <label className="pf-field">
        <span>Telefon lub e-mail</span>
        <input name="contact" type="text" required disabled={busy} />
      </label>
      <label className="pf-field">
        <span>Biuro nieruchomości <small>(opcjonalnie)</small></span>
        <input name="agency" type="text" autoComplete="organization" disabled={busy} />
      </label>
      <label className="pf-field">
        <span>Link do ogłoszenia <small>(opcjonalnie)</small></span>
        <input name="listing" type="text" inputMode="url" disabled={busy} />
      </label>
      <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <ConsentCheckbox marketingConsent={marketingConsent} setMarketingConsent={setMarketingConsent} disabled={busy} />
      <button className="pf-btn pf-btn--lamp" type="submit" disabled={busy}>{busy ? 'Wysyłanie…' : 'Zapytaj o film'}</button>
      <PrivacyNote />
    </form>
  );
};

/*
 * The first screen: each move of the scroll glides the camera through the show flat, from the living room to the dining table.
 * The flat is our own 3D scene (render/nieruchomosci/flat.py), rebuilt from the generated photo shown lower on the page.
 * WAY = camera [x, y, angle] along the walk, FOCUS = [progress, % of the picture kept in view on a narrow phone].
 */
const WAY = [[0.0,0.0,90.0],[0.02,0.08,90.0],[0.08,0.24,90.1],[0.13,0.4,90.1],[0.18,0.57,90.2],[0.23,0.73,90.2],[0.29,0.9,90.3],[0.34,1.06,90.4],[0.4,1.23,90.5],[0.46,1.39,90.6],[0.52,1.55,90.8],[0.59,1.71,91.0],[0.65,1.87,91.2],[0.72,2.03,91.4],[0.79,2.19,91.7],[0.85,2.35,92.1],[0.9,2.5,92.4],[0.95,2.67,92.9],[1.0,2.83,93.4],[1.04,3.0,94.0],[1.07,3.17,94.7],[1.11,3.34,95.6],[1.13,3.51,96.5],[1.15,3.69,97.7],[1.16,3.86,99.0],[1.17,4.03,100.6],[1.16,4.2,102.4],[1.16,4.38,104.5],[1.15,4.55,106.7],[1.14,4.72,108.9],[1.14,4.8,110.0]];
const FOCUS = [[0,40],[.4,46],[.75,38],[1,42]];
// The clip starts and stops softly. Read through this table, every bit of scroll moves the camera the same distance.
const PACE = [.0,.043,.067,.091,.115,.139,.163,.187,.211,.235,.259,.284,.308,.332,.356,.38,.404,.428,.452,.476,.5,.524,.548,.572,.596,.62,.644,.668,.692,.716,.741,.765,.789,.813,.837,.861,.885,.909,.933,.957,1.0].map((n) => [n]);
// The camera sets off by itself when the page opens and covers this part of the way.
const LEAD = 0.1;
const BEATS = [
  { from: -1, to: 0.22 },
  { from: 0.28, to: 0.52 },
  { from: 0.58, to: 0.82 },
  { from: 0.88, to: 2 },
];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const between = (list, t) => {
  const f = clamp(t, 0, 1) * (list.length - 1);
  const i = Math.min(list.length - 2, Math.floor(f));
  return list[i].map((n, k) => n + (list[i + 1][k] - n) * (f - i));
};
const focusAt = (t) => {
  const i = Math.max(1, FOCUS.findIndex(([at]) => t <= at));
  const [a, b] = [FOCUS[i - 1], FOCUS[i]];
  return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]);
};
const WAY_LINE = `M${WAY.map(([x, y]) => `${x} ${-y}`).join('L')}`;
const viewCone = ([x, y, deg]) => {
  const r = (deg * Math.PI) / 180;
  const ray = (a) => `${(x + Math.cos(a) * 2.4).toFixed(2)} ${(-(y + Math.sin(a) * 2.4)).toFixed(2)}`;
  return `M${x.toFixed(2)} ${(-y).toFixed(2)}L${ray(r + 0.8)}A2.4 2.4 0 0 1 ${ray(r - 0.8)}Z`;
};

const FlatWalk = () => {
  const box = useRef(null);

  useEffect(() => {
    const root = box.current;
    if (PRERENDER || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const stage = root.querySelector('.pf-tour__stage');
    const says = [...root.querySelectorAll('.pf-tour__say')];
    const dim = root.querySelector('.pf-tour__dim');
    const cone = root.querySelector('.pf-tour__cone');
    const dot = root.querySelector('.pf-tour__cam');
    const [small, large] = root.querySelectorAll('video');
    const stop = new AbortController();
    const { signal } = stop;
    const urls = [];
    let video = null;
    let now = 0;
    let last = -1;
    let lead = 0;
    let set = 0;
    let clock = 0;
    let raf = 0;

    const draw = (t) => {
      let shade = 0.3;
      says.forEach((el, i) => {
        const { from, to } = BEATS[i];
        const o = clamp(Math.min((t - from) / 0.05, (to - t) / 0.05), 0, 1);
        el.style.opacity = o;
        el.style.visibility = o ? 'visible' : 'hidden';
        // In from below, out at the top, with the direction of the scroll.
        el.style.transform = `translateY(${(1 - o) * (t < (from + to) / 2 ? 72 : -72)}px)`;
        shade = Math.max(shade, o);
      });
      dim.style.opacity = shade;
      const cam = between(WAY, between(PACE, t)[0]);
      cone.setAttribute('d', viewCone(cam));
      dot.setAttribute('cx', cam[0]);
      dot.setAttribute('cy', -cam[1]);
      stage.style.setProperty('--focus', `${focusAt(t)}%`);
    };
    const place = (v) => {
      const s = between(PACE, now)[0] * (v.duration - 0.03);
      if (!v.seeking && Math.abs(v.currentTime - s) > 0.012) v.currentTime = s;
    };
    const tick = (ms = 0) => {
      const dt = Math.min(50, ms - clock || 16);
      clock = ms;
      if (video && lead < 1) {
        set = Math.min(1, set + dt / 2600);
        lead = 1 - (1 - set) ** 3;
      }
      const scrolled = clamp(-root.getBoundingClientRect().top / (root.offsetHeight - window.innerHeight), 0, 1);
      const start = LEAD * lead;
      const want = start + (1 - start) * scrolled;
      now += (want - now) * (1 - Math.exp(-dt / 70));
      if (Math.abs(want - now) < 0.0004) now = want;
      if (now !== last) {
        draw(now);
        last = now;
      }
      if (video) place(video);
      raf = requestAnimationFrame(tick);
    };

    /*
     * One move of the thumb or the wheel takes the visitor to the next caption (asked for by Michał on 31.12.2026).
     * The four stops are evenly spaced; a fifth one is the section below. Zooming, the ends of the walk and the rest of the page scroll as usual.
     */
    const fly = { on: false, to: 0, k: 0, end: 0 };
    const top = () => root.getBoundingClientRect().top + window.scrollY;
    const walk = () => root.offsetHeight - window.innerHeight;
    const final = BEATS.length - 1;
    const stopAt = (i) => Math.round(i > final ? top() + root.offsetHeight : top() + (walk() * i) / final);
    const goTo = (i) => {
      const from = window.scrollY;
      const to = stopAt(i);
      if (Math.abs(to - from) < 2) return;
      const id = {};
      Object.assign(fly, { on: true, to: i, k: 0, id });
      const time = i > final ? 900 : 1250;
      let t0 = 0;
      const move = (ms) => {
        if (signal.aborted || fly.id !== id) return;
        t0 = t0 || ms;
        const k = Math.min(1, (ms - t0) / time);
        fly.k = k;
        const e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
        window.scrollTo({ top: from + (to - from) * e, behavior: 'instant' });
        if (k < 1) requestAnimationFrame(move);
        else Object.assign(fly, { on: false, end: performance.now() });
      };
      requestAnimationFrame(move);
    };
    // Where one move leads from here; null leaves the scroll to the browser.
    const next = (dir) => {
      const y = window.scrollY;
      if (y < top() - 2 || y > stopAt(final) + 2) return null;
      const at = ((y - top()) / walk()) * final;
      const i = dir > 0 ? Math.floor(at + 0.02) + 1 : Math.ceil(at - 0.02) - 1;
      return i < 0 ? null : i;
    };
    const step = (dir) => {
      if (fly.on) {
        // A second quick move goes one further, once the first is nearly done.
        if (fly.k > 0.6 && fly.to + dir >= 0 && fly.to + dir <= final) goTo(fly.to + dir);
        return true;
      }
      const i = next(dir);
      if (i === null) return false;
      goTo(i);
      return true;
    };
    const zoomed = () => window.visualViewport && window.visualViewport.scale > 1.02;

    const wheel = { at: 0, size: 0 };
    const onWheel = (e) => {
      if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || zoomed()) return;
      const t = performance.now();
      const size = Math.abs(e.deltaY) * (e.deltaMode ? 33 : 1);
      const dir = Math.sign(e.deltaY);
      // A trackpad keeps sending ever smaller events after the fingers are gone: those belong to the same move.
      const fresh = t - wheel.at > 160 || (!fly.on && t - fly.end > 200 && (size > wheel.size * 1.8 + 8 || (size >= 50 && size >= wheel.size)));
      wheel.at = t;
      wheel.size = size;
      const edge = stopAt(final);
      if (!fly.on && dir < 0 && window.scrollY > edge + 2 && window.scrollY - size < edge) {
        e.preventDefault();
        goTo(final);
        return;
      }
      if (!fly.on && next(dir) === null) return;
      e.preventDefault();
      if (fresh) step(dir);
    };
    const touch = { y: null, done: false, held: false };
    const onTouchStart = (e) => {
      Object.assign(touch, { y: e.touches.length === 1 && !zoomed() ? e.touches[0].clientY : null, x: e.touches[0].clientX, done: false, held: false });
    };
    const onTouchMove = (e) => {
      if (touch.y === null || e.touches.length > 1) return;
      const move = touch.y - e.touches[0].clientY;
      if (!move) return;
      if (!touch.held && !fly.on && next(Math.sign(move)) === null) {
        touch.y = null;
        return;
      }
      touch.held = true;
      if (e.cancelable) e.preventDefault();
      if (!touch.done && Math.abs(move) > 22 && Math.abs(move) > Math.abs(touch.x - e.touches[0].clientX)) {
        touch.done = true;
        step(Math.sign(move));
      }
    };
    const onKey = (e) => {
      const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
      if (!dir || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, [role="dialog"]') || (e.key === ' ' && e.target.closest('a, button, summary'))) return;
      if (step(dir)) e.preventDefault();
    };
    // Left between two captions, for example by the scroll bar or a fling from below: settle on the nearest one.
    let rest = 0;
    const onScroll = () => {
      clearTimeout(rest);
      if (fly.on) return;
      rest = setTimeout(() => {
        const at = ((window.scrollY - top()) / walk()) * final;
        if (!fly.on && touch.y === null && at > 0 && at < final && Math.abs(at - Math.round(at)) > 0.01) goTo(Math.round(at));
      }, 260);
    };
    window.addEventListener('wheel', onWheel, { passive: false, signal });
    window.addEventListener('touchstart', onTouchStart, { passive: true, signal });
    window.addEventListener('touchmove', onTouchMove, { passive: false, signal });
    ['touchend', 'touchcancel'].forEach((n) => window.addEventListener(n, () => { touch.y = null; onScroll(); }, { passive: true, signal }));
    window.addEventListener('keydown', onKey, { signal });
    window.addEventListener('scroll', onScroll, { passive: true, signal });

    // A whole clip is fetched first, so every jump of the scroll is already in memory.
    const load = async (el, width) => {
      const file = `${M}/mieszkanie-${width}.mp4`;
      let src = file;
      try {
        const res = await fetch(file, { signal });
        if (!res.ok) throw new Error(String(res.status));
        src = URL.createObjectURL(new Blob([await res.blob()], { type: 'video/mp4' }));
        urls.push(src);
      } catch (err) {
        if (signal.aborted) return;
      }
      await new Promise((done) => {
        el.addEventListener('loadeddata', done, { once: true, signal });
        el.muted = true;
        el.preload = 'auto';
        el.src = src;
        el.load();
        // iOS decodes frames only after a first play.
        window.addEventListener('touchstart', () => el.play().then(() => el.pause()).catch(() => {}), { once: true, passive: true, signal });
      });
      // Move to the current spot before it is shown, so the sharper clip takes over without a jump.
      if (now > 0.01) {
        await new Promise((done) => {
          el.addEventListener('seeked', done, { once: true, signal });
          el.currentTime = between(PACE, now)[0] * (el.duration - 0.03);
        });
      }
      video = el;
      el.style.opacity = 1;
    };
    const shown = Math.max(stage.offsetWidth, (stage.offsetHeight * 16) / 9);
    const width = window.innerWidth < 760 ? 1280 : pickSize([1920, 2880], shown);
    load(small, 1280).then(() => {
      if (width > 1280 && !signal.aborted) load(large, width);
    });
    tick();
    return () => {
      stop.abort();
      clearTimeout(rest);
      cancelAnimationFrame(raf);
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const say = (i) => ({ className: 'pf-tour__say', style: i ? { opacity: 0, visibility: 'hidden' } : undefined });
  return (
    <section className="pf-tour" ref={box} aria-label="Spacer po mieszkaniu">
      <div className="pf-tour__stage">
        <img src={`${M}/mieszkanie-1920.jpg`} srcSet={`${M}/mieszkanie-1280.jpg 1280w, ${M}/mieszkanie-1920.jpg 1920w, ${M}/mieszkanie-2880.jpg 2880w`} sizes="max(100vw, 178vh)" alt="Jasny salon z sofą, orzechową ścianą i wyjściem na balkon, w głębi jadalnia i kuchnia" fetchPriority="high" />
        <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="pf-tour__dim" />
        <div {...say(0)}>
          <h1>{nb('Pokaż mieszkanie w ruchu. Wystarczą zdjęcia z ogłoszenia.')}</h1>
          <p>{nb('Dla biur nieruchomości i agentów. Przewiń w dół i przejdź przez salon.')}</p>
          <div className="pf-tour__act">
            <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
            <span>od 199 zł za film</span>
          </div>
        </div>
        <div {...say(1)}>
          <h2>{nb('Kupujący widzi, jak salon łączy się z jadalnią i kuchnią')}</h2>
          <p>{nb('Zdjęcia pokazują pomieszczenia osobno. Film pokazuje, jak się przez nie przechodzi.')}</p>
        </div>
        <div {...say(2)}>
          <h2>{nb('Około sześciu ujęć, każde z innego zdjęcia')}</h2>
          <p>{nb('Razem ok. 30 sekund, z muzyką i logo biura w cenie.')}</p>
        </div>
        <div {...say(3)}>
          <h2 className="pf-tour__price"><small>od</small> 199 zł</h2>
          <p>{nb('za film jednej nieruchomości, domu albo mieszkania')}</p>
          <div className="pf-tour__act">
            <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
          </div>
        </div>
        <svg className="pf-tour__plan" viewBox="-2.4 -9.1 6.7 9.9" aria-hidden="true">
          <path className="pf-tour__cone" d={viewCone(WAY[0])} />
          <g className="pf-tour__thin">
            <path d="M-1.45 -5.35V-2.5H-.4V-4.15H.3V-5.2H-.4V-5.35z" />
            <circle cx=".27" cy="-3.02" r=".45" />
            <path d="M1.7 -4.64H2.1V-2.54H1.7z" />
            <path d="M-1.02 -7V-6.13H.75V-7z" />
            <path d="M-1.93 -8.25H2.08" />
          </g>
          <path className="pf-tour__wall" d="M2.1 .4V-5.18H4.1M4.1 -6.65H2.1V-8.8H-2.1V-7.66M-2.1 -6.28V-3.94M-2.1 -.4V.4" />
          <path className="pf-tour__glass" d="M-2.1 -7.66V-6.28M-2.1 -3.94V-.4" />
          <path className="pf-tour__way" d={WAY_LINE} />
          <circle className="pf-tour__cam" cx={WAY[0][0]} cy={-WAY[0][1]} r=".17" />
        </svg>
      </div>
    </section>
  );
};

const PropertyFilmPage = () => (
  <div className="pf">
    <Seo
      title="Film ze zdjęć nieruchomości dla biur i agentów | VisiLogo"
      description="Ze zdjęć z ogłoszenia robimy film z płynnym przejazdem kamery przez dom lub mieszkanie. Muzyka, logo biura i lektor na życzenie w cenie. Od 199 zł za film."
      path={PROPERTY_FILM_PATH}
      image={`${SITE_URL}${M}/og.jpg`}
      jsonLd={[
        crumbSchema([{ name: 'Filmy dla nieruchomości', path: PROPERTY_FILM_PATH }]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Film ze zdjęć nieruchomości',
          serviceType: 'Produkcja filmów ze zdjęć dla biur nieruchomości',
          url: `${SITE_URL}${PROPERTY_FILM_PATH}`,
          provider: { '@id': `${SITE_URL}/#firma` },
          areaServed: 'PL',
        },
      ]}
    />

    <header className="pf-nav">
      <Link className="pf-logo" to="/" aria-label="VisiLogo, strona główna">
        <Mark />
        <span>VisiLogo</span>
      </Link>
      <nav aria-label="Sekcje">
        <a href="#przejazd">Przed i po</a>
        <a href="#zakres">Zakres i cena</a>
        <a href="#pytania">Pytania</a>
      </nav>
      <a className="pf-nav__tel" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
    </header>

    <FlatWalk />

    <section className="pf-band pf-night" id="przejazd">
      <div className="pf-wrap">
        <div className="pf-head">
          <h2>{nb('Przed: zdjęcie. Po: film.')}</h2>
          <p>{nb('Zdjęcie to kadr, jaki trafia do ogłoszenia. Film powstał z tego jednego zdjęcia, bez kamery i bez wizyty na miejscu. Tak samo powstanie film z Twoich zdjęć.')}</p>
        </div>
        <PhotoToFilm />
        <p className="pf-small">{nb('To mieszkanie pokazowe. Zdjęcie i ruch kamery w filmie stworzyła AI, a spacer na początku strony to nasza wizualizacja 3D tego samego salonu. Nie jest to oferta sprzedaży ani realizacja dla klienta.')}</p>
      </div>
    </section>

    <section className="pf-band" id="zakres">
      <div className="pf-wrap pf-sheet">
        <div className="pf-sheet__price">
          <h2>Karta filmu</h2>
          <p className="pf-price"><small>od</small> <span>199 zł</span></p>
          <p>{nb('za film jednej nieruchomości, domu albo mieszkania')}</p>
          <a className="pf-btn pf-btn--night" href="#zamow">Zapytaj o film</a>
        </div>
        <dl className="pf-facts">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{nb(v)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="pf-band pf-band--join">
      <div className="pf-wrap">
        <h2>Od zdjęć do filmu</h2>
        <ol className="pf-steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{nb(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="pf-truth">
      <img src={`${M}/balkon-1920.jpg`} alt="" width="1920" height="1080" loading="lazy" />
      <div className="pf-truth__copy">
        <h2>{nb('Film ma się zgadzać ze zdjęciem')}</h2>
        <p>{nb('Każde ujęcie porównujemy ze zdjęciem: układ, meble, okna i widok mają się zgadzać. Nie dodajemy mebli i nie poprawiamy wnętrz.')}</p>
        <p>{nb('Kiedy kamera się przesuwa, odsłania miejsca, których zdjęcie nie pokazało, na przykład podłogę za sofą albo to, co zasłania krzesło. Te fragmenty dorysowuje AI. W filmie z salonu są to drzwi, które pod koniec wyłaniają się zza orzechowej ściany. Takie miejsca wskażemy przed publikacją, a na filmie będzie napis, że ruch kamery stworzyła AI.')}</p>
      </div>
    </section>

    <section className="pf-band" id="pytania">
      <div className="pf-wrap pf-faq">
        <h2>Pytania</h2>
        <div>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{nb(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className="pf-band pf-night" id="zamow">
      <div className="pf-wrap pf-end">
        <div>
          <h2>{nb('Od której nieruchomości zaczynamy?')}</h2>
          <p>{nb('Wyślij link do ogłoszenia. W ciągu jednego dnia roboczego powiemy, czy zdjęcia nadają się na film, i potwierdzimy cenę oraz termin.')}</p>
          <p>
            <a className="pf-tel" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
        <LeadForm />
      </div>
    </section>

    <footer className="pf-foot">
      <span>VisiLogo, Kielce. Pracujemy zdalnie w całej Polsce.</span>
      <nav aria-label="Stopka">
        <Link to="/">Strona główna VisiLogo</Link>
        <Link to="/filmy-na-social-media">Filmy na social media</Link>
        <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
      </nav>
    </footer>
  </div>
);

export default PropertyFilmPage;
