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
import { FAN, ROUTE } from '../data/showFlat';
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

const SHOTS = [
  { file: 'przedpokoj', room: 'Przedpokój', text: 'Od progu widać salon na końcu korytarza.' },
  { file: 'salon', room: 'Salon', text: 'Kamera płynie obok sofy w stronę jadalni.' },
  { file: 'kuchnia', room: 'Kuchnia z jadalnią', text: 'Zbliżenie do stołu, aneks zostaje w tle.' },
  { file: 'sypialnia', room: 'Sypialnia', text: 'Powolny ruch od okna do zabudowanej szafy.' },
  { file: 'lazienka', room: 'Łazienka', text: 'Krótki najazd od umywalki do prysznica.' },
  { file: 'balkon', room: 'Balkon', text: 'Ostatnie ujęcie: widok i logo biura.' },
];

const FACTS = [
  ['Długość', 'ok. 30 sekund, ok. 6 ujęć, każde z innego zdjęcia'],
  ['Plik', 'poziomy film 16:9 na stronę oferty, YouTube i Facebooka oraz do wysłania kupującemu'],
  ['Muzyka i logo biura', 'w cenie'],
  ['Lektor', 'na życzenie, w cenie'],
  ['Poprawki', 'jedna runda w cenie'],
  ['Wersja pionowa', 'osobne ujęcia, wyceniamy ją oddzielnie'],
];

const STEPS = [
  { title: 'Wysyłasz link do ogłoszenia', text: 'W ciągu jednego dnia roboczego mówimy, które zdjęcia nadają się do filmu, i potwierdzamy cenę oraz termin.' },
  { title: 'Ustalamy kolejność ujęć', text: 'Przesyłasz wybrane zdjęcia i logo. Układamy je tak, jak prowadzisz kupującego: od wejścia, przez część dzienną, po balkon albo ogród.' },
  { title: 'Robimy film', text: 'Każde ujęcie porównujemy ze zdjęciem. Potem montujemy całość z muzyką, logo i, jeśli chcesz, z lektorem.' },
  { title: 'Sprawdzasz i publikujesz', text: 'Znasz tę nieruchomość, więc ostatnie słowo należy do Ciebie. Po poprawkach dostajesz gotowy plik.' },
];

const FAQS = [
  { q: 'Jakie zdjęcia są potrzebne?', a: 'Najlepiej co najmniej sześć ostrych, jasnych i poziomych zdjęć, każde z innego miejsca. Mogą być z telefonu. Film nie naprawi ciemnego ani krzywego kadru, dlatego przed startem mówimy, których zdjęć lepiej nie używać.' },
  { q: 'Czy ktoś musi przyjechać na miejsce?', a: 'Nie. Pracujemy tylko na przesłanych zdjęciach, więc film może powstać także wtedy, gdy mieszkanie jest już wynajęte albo klucze ma właściciel.' },
  { q: 'Ile trwa przygotowanie filmu?', a: 'Termin podajemy razem z potwierdzeniem ceny, po obejrzeniu zdjęć. Zależy od liczby ujęć i od tego, czy film ma mieć lektora.' },
  { q: 'Czy film będzie oznaczony jako zrobiony z pomocą AI?', a: 'Tak. Na filmie jest krótki napis, że ruch kamery stworzyła AI. Kupujący wie, co ogląda, a biuro nie ryzykuje zarzutu, że wprowadza w błąd.' },
  { q: 'Kto musi zgodzić się na użycie zdjęć?', a: 'Biuro potrzebuje prawa do przerabiania zdjęć i zgody właściciela nieruchomości. Prosimy o potwierdzenie, zanim zaczniemy.' },
  { q: 'Czy zrobicie też wersję pionową, na rolki?', a: 'Tak. Pionowy film wymaga osobnych ujęć, dlatego wyceniamy go oddzielnie.' },
  { q: 'Czy pokażecie nasz film innym?', a: 'Tylko za zgodą biura. Bez niej film trafia wyłącznie do Was.' },
];

const Mark = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="15" fill="#16181f" />
    <path d="M9 16h11.6l8.9 22.6L38.4 16H50L35 49H24z" fill="#fff" />
    <circle cx="50.5" cy="43.5" r="5.5" fill="#ff7a1a" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.9a1 1 0 0 1-.3 1.2L9.4 9a12 12 0 0 0 5.6 5.6l1.3-1.6a1 1 0 0 1 1.2-.3l2.9 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a2 2 0 0 1-2 1.6A15 15 0 0 1 5 5.5a2 2 0 0 1 1.6-2z" /></svg>
);

/* On a phone the one action stays under the thumb: from the end of the glide until the form comes into view. */
const ThumbBar = () => {
  const bar = useRef(null);
  useEffect(() => {
    const tour = document.querySelector('.pf-tour');
    const form = document.querySelector('#zamow');
    const at = { tour: true, form: false };
    const see = new IntersectionObserver((list) => {
      list.forEach((e) => { at[e.target === tour ? 'tour' : 'form'] = e.isIntersecting; });
      const on = !at.tour && !at.form;
      bar.current.classList.toggle('is-on', on);
      bar.current.inert = !on;
    }, { rootMargin: '0px 0px -20% 0px' });
    see.observe(tour);
    see.observe(form);
    // The header makes room while reading on and comes back with the first move up.
    const nav = document.querySelector('.pf-nav');
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      nav.classList.toggle('is-away', y > last && !at.tour);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      see.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return (
    <div className="pf-thumb" ref={bar}>
      <p><b>od 199 zł</b> za film</p>
      <a className="pf-btn" href="#zamow">Zapytaj o film</a>
    </div>
  );
};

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
  // On a phone the two share one frame and this switch decides which is on top.
  const [side, setSide] = useState('film');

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
    <div className="pf-pair" data-side={side}>
      <div className="pf-switch" role="group" aria-label="Porównanie">
        <button type="button" aria-pressed={side === 'foto'} onClick={() => setSide('foto')}>Zdjęcie</button>
        <button type="button" aria-pressed={side === 'film'} onClick={() => setSide('film')}>Film</button>
      </div>
      <figure className="pf-pair__foto">
        <img src={`${M}/salon-foto-1920.jpg`} srcSet={`${M}/salon-foto-1280.jpg 1280w, ${M}/salon-foto-1920.jpg 1920w`} sizes="(max-width: 960px) 100vw, 50vw" width="1920" height="1080" loading="lazy" alt="Zdjęcie salonu z sofą, stolikiem i przeszklonym wyjściem na balkon, w głębi jadalnia i kuchnia" />
        <figcaption><b>Przed</b> jedno zdjęcie</figcaption>
      </figure>
      <figure className="pf-pair__po">
        <div className="pf-film">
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
 * One clip (render/nieruchomosci/plynnie.py) holds seven ready moves at 60 frames a second, each with its own soft start and stop:
 * the opening, three moves on and three back. The browser plays them; it never scrubs, because scrubbing drops frames.
 * Every move starts on the very picture the last one ended on. Between two moves the clip holds still for 12 frames.
 */
const MOVES = (() => {
  let at = 0;
  return [216, 144, 144, 144, 144, 144, 144].map((frames) => {
    const move = [at / 60, (at + frames) / 60];
    at += frames + 13;
    return move;
  });
})();
const LAST = 3;
const moveTo = (i, from) => MOVES[i > from ? i : 4 + i];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const between = (list, t) => {
  const f = clamp(t, 0, 1) * (list.length - 1);
  const i = Math.min(list.length - 2, Math.floor(f));
  return list[i].map((n, k) => n + (list[i + 1][k] - n) * (f - i));
};
const FlatWalk = () => {
  const box = useRef(null);

  useEffect(() => {
    const root = box.current;
    if (PRERENDER || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const view = root.querySelector('.pf-tour__view');
    const says = [...root.querySelectorAll('.pf-tour__say')];
    const bars = [...root.querySelectorAll('.pf-tour__bar i')];
    const nav = document.querySelector('.pf-nav');
    const [small, large] = root.querySelectorAll('video');
    const stop = new AbortController();
    const { signal } = stop;
    const urls = [];
    const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

    const show = (i) => {
      says.forEach((el, k) => { el.classList.toggle('is-on', k === i); el.classList.toggle('is-past', k < i); });
      bars.forEach((el, k) => el.classList.toggle('is-on', k <= i));
    };

    /* The camera: knows where it stands (at), where it should be (want) and plays the moves in between. */
    const film = { video: null, at: -1, want: 0, busy: false };
    const seek = (v, t) => new Promise((done) => {
      // Half a frame in, so rounding can never land on the picture before.
      const to = t + 1 / 120;
      if (Math.abs(v.currentTime - to) < 0.004 && !v.seeking) { done(); return; }
      v.addEventListener('seeked', done, { once: true, signal });
      v.currentTime = to;
    });
    const stillOf = (i) => (i ? MOVES[i][1] : MOVES[0][1]);
    const play = async (v, [from, to]) => {
      await seek(v, from);
      try {
        await v.play();
      } catch (err) {
        await seek(v, to);
        return;
      }
      let seen = -1;
      let since = performance.now();
      while (!signal.aborted && v.currentTime < to + 1 / 120) {
        if (v.currentTime !== seen) {
          seen = v.currentTime;
          since = performance.now();
        } else if (v.paused && !document.hidden) {
          v.play().catch(() => {});
        }
        // Stuck for long, for example in a power saving mode: take the last picture and go on.
        if (!document.hidden && performance.now() - since > 1500) break;
        // eslint-disable-next-line no-await-in-loop
        await new Promise(requestAnimationFrame);
      }
      v.pause();
      if (v.currentTime < to) await seek(v, to);
    };
    const run = async () => {
      if (film.busy || !film.video) return;
      film.busy = true;
      while (!signal.aborted && film.at !== film.want) {
        const { video: v, at, want } = film;
        const next = at < 0 || Math.abs(want - at) > 1 ? want : at + Math.sign(want - at);
        // eslint-disable-next-line no-await-in-loop
        if (next === 0 && at < 0) await play(v, MOVES[0]);
        // eslint-disable-next-line no-await-in-loop
        else if (at < 0 || Math.abs(next - at) > 1) await seek(v, stillOf(next));
        // eslint-disable-next-line no-await-in-loop
        else await play(v, moveTo(next, at));
        film.at = next;
      }
      film.busy = false;
      // Wait on the first picture of the next move on: it looks the same, and the move then starts at once.
      if (!signal.aborted && film.at < LAST) await seek(film.video, MOVES[film.at + 1][0]);
    };
    const go = (i) => {
      film.want = clamp(i, 0, LAST);
      show(film.want);
      run();
    };

    /*
     * One move of the thumb or the wheel takes the visitor to the next caption (asked for by Michał on 31.12.2026).
     * The four stops are evenly spaced; a fifth one is the section below. Zooming, the ends of the walk and the rest of the page scroll as usual.
     */
    // On a phone the header floats over the picture and takes no room.
    const room = () => (getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0);
    let bar = room();
    const sizes = new ResizeObserver(() => { bar = room(); });
    sizes.observe(nav);
    const walk = () => root.offsetHeight - window.innerHeight + bar;
    const fly = { on: false, to: 0, k: 0, end: 0 };
    const top = () => root.getBoundingClientRect().top + window.scrollY - bar;
    const final = LAST;
    const stopAt = (i) => Math.round(i > final ? top() + root.offsetHeight : top() + (walk() * i) / final);
    const goTo = (i) => {
      const from = window.scrollY;
      const to = stopAt(i);
      if (Math.abs(to - from) < 2) return;
      const id = {};
      go(i);
      Object.assign(fly, { on: true, to: i, k: 0, id });
      const time = 900;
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
      const near = clamp(Math.round(((window.scrollY - top()) / walk()) * final), 0, final);
      if (near !== film.want) go(near);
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

    // The whole clip is fetched first, so a move never waits for the network.
    const load = async (el, name) => {
      const file = `${M}/przejazd-${name}.mp4`;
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
      });
      // The sharper clip takes over between two moves, on the same picture.
      // eslint-disable-next-line no-await-in-loop
      while (film.busy && !signal.aborted) await sleep(100);
      if (signal.aborted) return;
      film.busy = true;
      if (film.at >= 0) await seek(el, film.at < LAST ? MOVES[film.at + 1][0] : stillOf(LAST));
      film.video = el;
      el.style.opacity = 1;
      film.busy = false;
      run();
    };
    const [w, h] = [view.offsetWidth, view.offsetHeight];
    if (w < 760 && w / h < 0.94) load(small, 'telefon');
    else {
      load(small, 1280).then(() => {
        const width = pickSize([1280, 1920, 2880], Math.max(w, (h * 16) / 9));
        if (width > 1280 && !signal.aborted) load(large, width);
      });
    }
    onScroll();
    return () => {
      stop.abort();
      sizes.disconnect();
      clearTimeout(rest);
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const say = (i) => ({ className: i ? 'pf-tour__say' : 'pf-tour__say is-on' });
  return (
    <section className="pf-tour" ref={box} aria-label="Przejazd przez mieszkanie pokazowe">
      <div className="pf-tour__stage">
        <div className="pf-tour__view">
<picture>
            <source media="(max-width: 760px)" srcSet={`${M}/mieszkanie-tel.jpg`} />
            <img src={`${M}/mieszkanie-1920.jpg`} srcSet={`${M}/mieszkanie-1280.jpg 1280w, ${M}/mieszkanie-1920.jpg 1920w, ${M}/mieszkanie-2880.jpg 2880w`} sizes="max(100vw, 178vh)" alt="Jasny salon z sofą, orzechową ścianą i wyjściem na balkon, w głębi jadalnia i kuchnia" fetchPriority="high" />
          </picture>
          <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        <div className="pf-tour__panel">
          <div className="pf-tour__bar" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i}><i className={i ? undefined : 'is-on'} /></span>)}</div>
          <div {...say(0)}>
            <h1>{nb('Film ze zdjęć, które masz już w ogłoszeniu')}</h1>
            <p>{nb('Dla biur nieruchomości i agentów. Ok. 30 sekund płynnego ruchu przez dom lub mieszkanie, z muzyką i logo biura.')}</p>
            <div className="pf-tour__act">
              <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
              <span>od 199 zł za film</span>
            </div>
          </div>
          <div {...say(1)}>
            <h2>{nb('Kupujący od razu widzi układ')}</h2>
            <p>{nb('Z osobnych zdjęć trzeba go sobie złożyć w głowie. W ruchu widać, jak salon przechodzi w jadalnię i kuchnię.')}</p>
          </div>
          <div {...say(2)}>
            <h2>{nb('Bez ekipy i bez drugiej wizyty')}</h2>
            <p>{nb('Pracujemy na zdjęciach z ogłoszenia. Nie umawiasz operatora, właściciela ani kluczy.')}</p>
          </div>
          <div {...say(3)}>
            <h2 className="pf-tour__price"><small>od</small> 199 zł</h2>
            <p>{nb('za film jednego domu lub mieszkania. Muzyka, logo biura i runda poprawek są w cenie.')}</p>
            <div className="pf-tour__act">
              <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* The same flat cut open and seen from above: the camera on its route, in step with what it sees. */
const STOPS = [
  { at: 0, name: 'Przy wejściu' },
  { at: 0.36, name: 'Przy stoliku' },
  { at: 0.7, name: 'Przed jadalnią' },
  { at: 1, name: 'Przy stole' },
];
const points = (row) => row.map((n, i) => `${i % 2 ? ',' : ' '}${Math.round(n)}`).join('').trim();

const CutFlat = () => {
  const box = useRef(null);
  const video = useRef(null);
  const [near, setNear] = useState(0);
  const [playing, setPlaying] = useState(false);
  const wish = useRef(true);

  useEffect(() => {
    const v = video.current;
    if (PRERENDER) return undefined;
    wish.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cam = box.current.querySelector('.pf-cut__cam');
    const fan = box.current.querySelector('.pf-cut__fan');
    let raf = 0;
    let wait = 0;
    let visible = false;
    let was = -1;
    const start = () => { if (visible && wish.current) v.play().catch(() => {}); };
    const follow = () => {
      if (v.duration && v.currentTime !== was) {
        was = v.currentTime;
        const t = was / v.duration;
        const [x, y] = between(ROUTE, t);
        cam.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        fan.setAttribute('points', points(between(FAN, t)));
        setNear(STOPS.reduce((best, s, i) => (Math.abs(s.at - t) < Math.abs(STOPS[best].at - t) ? i : best), 0));
      }
      raf = requestAnimationFrame(follow);
    };
    const load = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      load.disconnect();
      v.preload = 'auto';
      v.src = `${M}/mieszkanie-${pickSize([1280, 1920], v.offsetWidth)}.mp4`;
    }, { rootMargin: '500px' });
    load.observe(v);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      clearTimeout(wait);
      if (visible) {
        raf = requestAnimationFrame(follow);
        start();
      } else v.pause();
    }, { threshold: 0.3 });
    seen.observe(box.current);
    const again = () => { wait = setTimeout(start, 2200); };
    v.addEventListener('canplay', start, { once: true });
    v.addEventListener('ended', again);
    return () => {
      load.disconnect();
      seen.disconnect();
      clearTimeout(wait);
      cancelAnimationFrame(raf);
      v.removeEventListener('canplay', start);
      v.removeEventListener('ended', again);
    };
  }, []);

  const jump = (at) => {
    const v = video.current;
    wish.current = false;
    v.pause();
    if (v.duration) v.currentTime = at * (v.duration - 0.04);
  };
  const toggle = () => {
    wish.current = !playing;
    if (playing) video.current.pause();
    else video.current.play().catch(() => {});
  };

  return (
    <div className="pf-cut" ref={box}>
      <div className="pf-cut__flat">
        <img src={`${M}/przekroj-1600.webp`} srcSet={`${M}/przekroj-1200.webp 1200w, ${M}/przekroj-1600.webp 1600w, ${M}/przekroj-2400.webp 2400w`} sizes="(max-width: 960px) 100vw, 60vw" width="1600" height="900" loading="lazy" alt="Mieszkanie pokazowe w przekroju, widok z góry: sofa i stolik, dalej stół z czterema krzesłami i aneks kuchenny" />
        <svg viewBox="0 0 1600 900" aria-hidden="true">
          <polygon className="pf-cut__fan" points={points(FAN[0])} />
          <polyline className="pf-cut__way" points={points(ROUTE.flat())} />
          <g className="pf-cut__cam" transform={`translate(${ROUTE[0].join(' ')})`}><circle r="26" /><circle r="13" /></g>
        </svg>
      </div>
      <div className="pf-cut__side">
        <div className="pf-film">
          <video ref={video} poster={`${M}/mieszkanie-1280.jpg`} width="1920" height="1080" muted playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="To samo mieszkanie z perspektywy kamery, przejazd od salonu do jadalni" />
          <button type="button" onClick={toggle}>{playing ? 'Zatrzymaj' : 'Odtwórz'}</button>
        </div>
        <div className="pf-cut__stops" role="group" aria-label="Miejsce kamery">
          {STOPS.map((s, i) => (
            <button type="button" key={s.name} aria-pressed={near === i} onClick={() => jump(s.at)}>{s.name}</button>
          ))}
        </div>
      </div>
    </div>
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
        <a href="#uklad">Układ mieszkania</a>
        <a href="#zakres">Zakres i cena</a>
        <a href="#pytania">Pytania</a>
      </nav>
      <div className="pf-nav__act">
        <a className="pf-nav__tel" href={PHONE_HREF}><PhoneIcon />{PHONE_DISPLAY}</a>
        <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
      </div>
    </header>

    <FlatWalk />

    <section className="pf-band pf-night" id="przejazd">
      <div className="pf-wrap">
        <div className="pf-head">
          <h2>{nb('Jedno zdjęcie i sześć sekund filmu')}</h2>
          <p>{nb('Zdjęcie to kadr, jaki trafia do ogłoszenia. Ujęcie powstało tylko z niego, bez kamery na miejscu. Kamera płynie równo, bez szarpnięć i nagłych przyspieszeń.')}</p>
        </div>
        <PhotoToFilm />
        <p className="pf-small">{nb('To mieszkanie pokazowe. Zdjęcia i ruch kamery w tym ujęciu stworzyła AI, a przejazd na początku strony i przekrój niżej to nasza wizualizacja 3D tego samego salonu. Nie jest to oferta sprzedaży ani realizacja dla klienta.')}</p>
      </div>
    </section>

    <section className="pf-band" id="ujecia">
      <div className="pf-wrap">
        <div className="pf-head">
          <h2>{nb('Sześć zdjęć układa się w jedną prezentację')}</h2>
          <p>{nb('Ujęcia idą w takiej kolejności, w jakiej oprowadzasz kupującego. Tak wyglądałby plan filmu dla naszego mieszkania pokazowego.')}</p>
        </div>
        <ol className="pf-shots">
          {SHOTS.map((s, i) => (
            <li key={s.file}>
              <picture>
                <source media="(max-width: 760px)" srcSet={`${M}/kadr-${s.file}-tel.jpg`} />
                <img src={`${M}/kadr-${s.file}-1280.jpg`} srcSet={`${M}/kadr-${s.file}-640.jpg 640w, ${M}/kadr-${s.file}-1280.jpg 1280w`} sizes="(max-width: 760px) 50vw, 32vw" width="1280" height="720" loading="lazy" alt="" />
              </picture>
              <h3><span>{`0:${String(i * 5).padStart(2, '0')}`}</span>{s.room}</h3>
              <p>{nb(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="pf-band pf-plan" id="uklad">
      <div className="pf-wrap">
        <div className="pf-head">
          <h2>{nb('Jeden przejazd pokazuje całą część dzienną')}</h2>
          <p>{nb('Zobacz z góry, którędy płynie kamera i co w tym czasie widzi kupujący. Wybierz miejsce albo obejrzyj cały przejazd.')}</p>
        </div>
        <CutFlat />
        <p className="pf-small">{nb('Wizualizacja 3D mieszkania pokazowego. Do filmu dla biura nie potrzebujemy projektu ani modelu, wystarczą zdjęcia.')}</p>
      </div>
    </section>

    <section className="pf-band" id="zakres">
      <div className="pf-wrap pf-sheet">
        <div className="pf-sheet__price">
          <h2>{nb('Co dostaje biuro i ile to kosztuje')}</h2>
          <p className="pf-price"><small>od</small> <span>199 zł</span></p>
          <p>{nb('za film jednego domu lub mieszkania. Cenę potwierdzamy po obejrzeniu zdjęć, zanim zaczniemy pracę.')}</p>
          <a className="pf-btn pf-btn--night" href="#zamow">Zapytaj o film</a>
        </div>
        <dl className="pf-facts">
          {FACTS.map(([k, v]) => (
            <div key={k} className={v.length < 24 ? 'is-short' : undefined}>
              <dt>{k}</dt>
              <dd>{nb(v)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="pf-band pf-band--join" id="wspolpraca">
      <div className="pf-wrap">
        <h2>{nb('Od linku do gotowego filmu')}</h2>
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

    <section className="pf-band pf-night" id="zgodnosc">
      <div className="pf-wrap pf-truth">
        <figure>
          <div className="pf-truth__frame">
            <img src={`${M}/salon-film-koniec-1920.jpg`} srcSet={`${M}/salon-film-koniec-1280.jpg 1280w, ${M}/salon-film-koniec-1920.jpg 1920w`} sizes="(max-width: 960px) 100vw, 58vw" width="1920" height="1080" loading="lazy" alt="Ostatnia klatka ujęcia salonu: zza orzechowej ściany wyłaniają się białe drzwi, których nie było na zdjęciu" />
            <span aria-hidden="true" />
          </div>
          <figcaption>{nb('Ostatnia klatka ujęcia z salonu. Zaznaczonych drzwi nie było na zdjęciu, dorysowała je AI.')}</figcaption>
        </figure>
        <div>
          <h2>{nb('Film musi się zgadzać z mieszkaniem')}</h2>
          <p>{nb('Układ, meble, okna i widok porównujemy ze zdjęciem w każdym ujęciu. Nie dodajemy mebli i nie poprawiamy wnętrz.')}</p>
          <p>{nb('Gdy kamera się przesuwa, odsłania miejsca, których zdjęcie nie pokazało. Te fragmenty dorysowuje AI, tak jak drzwi na tej klatce. Wskazujemy je przed publikacją, a jeśli nie zgadzają się z rzeczywistością, skracamy albo zmieniamy ujęcie.')}</p>
        </div>
      </div>
    </section>

    <section className="pf-band" id="pytania">
      <div className="pf-wrap pf-faq">
        <h2>{nb('Pytania agentów i biur')}</h2>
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
          <p>{nb('Wyślij link do ogłoszenia. W ciągu jednego dnia roboczego powiemy, które zdjęcia nadają się do filmu, i potwierdzimy cenę oraz termin. Zapytanie do niczego nie zobowiązuje.')}</p>
          <p>
            <a className="pf-tel" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
        <LeadForm />
      </div>
    </section>

    <ThumbBar />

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
