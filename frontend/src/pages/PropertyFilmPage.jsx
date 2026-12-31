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
 * The house is our own 3D scene (public/media/nieruchomosci). Never put an agency's photos here without its written consent.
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
  { title: 'Wysyłasz zdjęcia', text: 'Te same, które trafiają do ogłoszenia. Najlepiej co najmniej sześć ostrych, poziomych kadrów. Nie potrzebujemy ekipy ani drugiej wizyty w domu.' },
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

/* Camera path of the rendered shot, in metres (x to the right, y towards the garden). */
const CAM = { from: [3.3, -6.75], to: [1.55, -4.35], aimFrom: [-0.9, -1], aimTo: [-1.5, 0.6], half: 0.708 };
const ease = (t) => t * t * (3 - 2 * t) * 0.35 + t * 0.65;
const mix = (a, b, s) => a.map((v, i) => v + (b[i] - v) * s);

const cameraAt = (t) => {
  const s = ease(t);
  const [x, y] = mix(CAM.from, CAM.to, s);
  const [ax, ay] = mix(CAM.aimFrom, CAM.aimTo, s);
  const angle = Math.atan2(ay - y, ax - x);
  const ray = (a) => `${(x + Math.cos(a) * 3.4).toFixed(2)} ${(-(y + Math.sin(a) * 3.4)).toFixed(2)}`;
  return { x, y: -y, cone: `M${x.toFixed(2)} ${(-y).toFixed(2)}L${ray(angle + CAM.half)}A3.4 3.4 0 0 1 ${ray(angle - CAM.half)}Z` };
};

const FloorPlan = ({ t }) => {
  const cam = cameraAt(t);
  return (
    <svg className="pf-plan" viewBox="-5.7 -1.4 11.4 9.1" aria-hidden="true">
      <path className="pf-plan__cone" d={cam.cone} />
      <g className="pf-plan__thin">
        <path d="M-5.6 -1.1H5.6" strokeDasharray=".18 .14" />
        <rect x="-3.7" y="1.2" width="4.7" height="3.7" />
        <path d="M-2.4 3.7h1.7V1.5h1.32v3.45H-2.4z" />
        <circle cx="-2.15" cy="2.55" r=".58" />
        <circle cx="-1.45" cy="2" r=".3" />
        <rect x="-3.45" y=".5" width=".86" height=".8" transform="rotate(-20 -3 .9)" />
        <rect x="2" y="1.95" width="2.2" height="1.05" />
        <path d="M2.35 1.5h.4M2.9 1.5h.4M3.45 1.5h.4M2.35 3.45h.4M2.9 3.45h.4M3.45 3.45h.4" />
        <rect x="-5" y="1.5" width=".28" height="3.4" />
        <circle cx="-4.15" cy=".95" r=".42" />
      </g>
      <path className="pf-plan__glass" d="M-5 0H5" />
      <path className="pf-plan__wall" d="M-5 0V7.3H5V0" />
      <path className="pf-plan__path" d={`M${CAM.from[0]} ${-CAM.from[1]}L${CAM.to[0]} ${-CAM.to[1]}`} />
      <circle className="pf-plan__cam" cx={cam.x} cy={cam.y} r=".2" />
    </svg>
  );
};

// The prerendered HTML must show the first state of every control, or hydration breaks.
const PRERENDER = typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';

/* One photo, one camera move: the visitor drives it with a plain range input. */
const CameraWalk = () => {
  const video = useRef(null);
  const frame = useRef(null);
  const wanted = useRef(0);
  const raf = useRef(0);
  const used = useRef(false);
  const [t, setT] = useState(0);

  const seek = useCallback(() => {
    const v = video.current;
    if (!v || !v.duration || v.seeking) return;
    const time = wanted.current * (v.duration - 0.05);
    if (Math.abs(v.currentTime - time) > 0.015) v.currentTime = time;
  }, []);

  const go = useCallback((value) => {
    wanted.current = value;
    setT(value);
    seek();
  }, [seek]);

  useEffect(() => {
    const el = frame.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const v = video.current;
    // The film loads only when the visitor gets close to it.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      v.preload = 'auto';
      v.src = `${M}/salon-${pickSize([1280, 1920], el.offsetWidth)}.mp4`;
      near.disconnect();
    }, { rootMargin: '600px' });
    near.observe(el);
    // Shows the move once, unless the visitor has already taken the camera over.
    const demo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      demo.disconnect();
      if (reduce || PRERENDER) return;
      const t0 = performance.now() + 700;
      const tick = (now) => {
        if (used.current) return;
        const k = Math.min(1, Math.max(0, (now - t0) / 6000));
        go(k);
        if (k < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    demo.observe(el);
    return () => {
      near.disconnect();
      demo.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [go]);

  const drive = (event) => {
    if (!used.current) trackFilmPlay('Nieruchomości: przejazd kamery');
    used.current = true;
    go(Number(event.target.value) / 100);
  };

  const percent = Math.round(t * 100);
  return (
    <div className="pf-walk">
      <div className="pf-walk__frame" ref={frame}>
        <video ref={video} poster={`${M}/salon-1920.jpg`} width="1920" height="1080" muted playsInline preload="none" onSeeked={seek} onLoadedData={seek} aria-label="Salon z kominkiem i przeszkloną ścianą, widok na taras i basen o zmierzchu" />
        <span className="pf-walk__state" aria-hidden="true">{percent < 2 ? 'Zdjęcie' : 'Film'}</span>
      </div>
      <div className="pf-walk__side">
        <FloorPlan t={t} />
        <div>
          <label className="pf-walk__label" htmlFor="pf-camera">Przesuń kamerę</label>
          <input id="pf-camera" type="range" min="0" max="100" step="1" value={percent} onChange={drive} style={{ '--p': `${percent}%` }} aria-valuetext={`${percent}% przejazdu`} />
          <p className="pf-walk__ends" aria-hidden="true"><span>wejście</span><span>przy oknie</span></p>
        </div>
      </div>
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
 * The first screen: scrolling walks the camera from the garden, over the terrace and into the living room.
 * WAY = camera [x, y, angle] along the walk, FOCUS = [progress, % of the picture kept in view on a narrow phone].
 */
const WAY = [[6.9,13.6,-117.9],[6.71,13.14,-117.6],[6.53,12.69,-117.4],[6.36,12.24,-117.2],[6.17,11.78,-116.9],[5.98,11.31,-116.6],[5.78,10.82,-116.3],[5.55,10.29,-115.9],[5.3,9.73,-115.4],[5.01,9.13,-114.8],[4.71,8.51,-114.1],[4.4,7.88,-113.3],[4.09,7.23,-112.4],[3.78,6.58,-111.5],[3.48,5.94,-110.6],[3.16,5.29,-109.4],[2.83,4.62,-108.0],[2.51,3.94,-106.5],[2.21,3.28,-105.2],[1.95,2.63,-104.3],[1.75,2.0,-104.0],[1.59,1.4,-104.7],[1.43,0.81,-106.5],[1.32,0.24,-109.1],[1.28,-0.3,-112.0],[1.28,-0.81,-116.1],[1.28,-1.29,-122.0],[1.28,-1.76,-129.1],[1.28,-2.22,-136.8],[1.28,-2.7,-144.6],[1.32,-3.21,-153.2],[1.4,-3.75,-162.8],[1.51,-4.26,-172.7],[1.63,-4.69,-182.0],[1.75,-5.02,-190.1],[1.88,-5.28,-197.5],[2.03,-5.51,-204.5],[2.2,-5.71,-211.1],[2.37,-5.9,-217.7],[2.54,-6.09,-224.3],[2.7,-6.3,-231.0]];
const FOCUS = [[0,42],[.35,45],[.5,52],[.6,50],[.75,60],[1,50]];
const BEATS = [
  { from: -1, to: 0.17 },
  { from: 0.25, to: 0.45 },
  { from: 0.59, to: 0.78 },
  { from: 0.89, to: 2 },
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
  const ray = (a) => `${(x + Math.cos(a) * 5).toFixed(2)} ${(-(y + Math.sin(a) * 5)).toFixed(2)}`;
  return `M${x.toFixed(2)} ${(-y).toFixed(2)}L${ray(r + 0.62)}A5 5 0 0 1 ${ray(r - 0.62)}Z`;
};

const HouseWalk = () => {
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
    let raf = 0;

    const draw = (t) => {
      let shade = 0.3;
      says.forEach((el, i) => {
        const { from, to } = BEATS[i];
        const o = clamp(Math.min((t - from) / 0.045, (to - t) / 0.045), 0, 1);
        el.style.opacity = o;
        el.style.visibility = o ? 'visible' : 'hidden';
        el.style.transform = `translateY(${(1 - o) * 18}px)`;
        shade = Math.max(shade, o);
      });
      dim.style.opacity = shade;
      const cam = between(WAY, t);
      cone.setAttribute('d', viewCone(cam));
      dot.setAttribute('cx', cam[0]);
      dot.setAttribute('cy', -cam[1]);
      stage.style.setProperty('--focus', `${focusAt(t)}%`);
    };
    const place = (v) => {
      const s = now * (v.duration - 0.03);
      if (!v.seeking && Math.abs(v.currentTime - s) > 0.012) v.currentTime = s;
    };
    const tick = () => {
      const want = clamp(-root.getBoundingClientRect().top / (root.offsetHeight - window.innerHeight), 0, 1);
      now += (want - now) * 0.14;
      if (Math.abs(want - now) < 0.0004) now = want;
      if (now !== last) {
        draw(now);
        last = now;
      }
      if (video) place(video);
      raf = requestAnimationFrame(tick);
    };

    // A whole clip is fetched first, so every jump of the scroll is already in memory.
    const load = async (el, width) => {
      const file = `${M}/spacer-${width}.mp4`;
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
          el.currentTime = now * (el.duration - 0.03);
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
      cancelAnimationFrame(raf);
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const say = (i) => ({ className: 'pf-tour__say', style: i ? { opacity: 0, visibility: 'hidden' } : undefined });
  return (
    <section className="pf-tour" ref={box} aria-label="Spacer po domu">
      <div className="pf-tour__stage">
        <img src={`${M}/dom-1920.jpg`} srcSet={`${M}/dom-1280.jpg 1280w, ${M}/dom-1920.jpg 1920w, ${M}/dom-2880.jpg 2880w`} sizes="max(100vw, 178vh)" alt="Parterowy dom z basenem o zmierzchu, za nim las, w środku palą się lampy" fetchPriority="high" />
        <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <video muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="pf-tour__dim" />
        <div {...say(0)}>
          <h1>{nb('Pokaż dom w ruchu. Wystarczą zdjęcia z ogłoszenia.')}</h1>
          <p>{nb('Dla biur nieruchomości i agentów. Przewiń w dół i wejdź do środka.')}</p>
          <div className="pf-tour__act">
            <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
            <span>od 199 zł za film</span>
          </div>
        </div>
        <div {...say(1)}>
          <h2>{nb('Kupujący widzi, jak się wchodzi z tarasu do domu')}</h2>
          <p>{nb('Zdjęcia pokazują pomieszczenia osobno. Film prowadzi przez nie po kolei.')}</p>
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
        <svg className="pf-tour__plan" viewBox="-9.6 -14.2 19.2 21.8" aria-hidden="true">
          <path className="pf-tour__cone" d={viewCone(WAY[0])} />
          <g className="pf-tour__thin">
            <path d="M-9.4 0V-8.9H9.4V0" />
            <path d="M-6.5 -4.2H6.5V-8.5H-6.5z" />
            <path d="M-2.4 3.7h1.7V1.5h1.32v3.45H-2.4zM2 1.95h2.2V3H2zM-5 1.5h.3v3.4H-5M-1.7 7.1V6.9H2.5v.2" />
            <path d="M-5 0H0M2.5 0H5" />
          </g>
          <path className="pf-tour__wall" d="M-5 0V7.3H5V0M-9.2 0H-5M5 0H9.2" />
          <path className="pf-tour__way" d={WAY_LINE} />
          <circle className="pf-tour__cam" cx={WAY[0][0]} cy={-WAY[0][1]} r=".42" />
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
        <a href="#przejazd">Przejazd</a>
        <a href="#zakres">Zakres i cena</a>
        <a href="#pytania">Pytania</a>
      </nav>
      <a className="pf-nav__tel" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
    </header>

    <HouseWalk />

    <section className="pf-band pf-night" id="przejazd">
      <div className="pf-wrap">
        <div className="pf-head">
          <h2>{nb('Jedno zdjęcie. Kamera wchodzi do środka.')}</h2>
          <p>{nb('Na zdjęciu widać pokój. W filmie widać, jak się przez niego idzie: co jest za sofą, gdzie jest okno i dokąd prowadzi. Przesuń suwak i sprawdź.')}</p>
        </div>
        <CameraWalk />
        <p className="pf-small">{nb('Dom na tej stronie to nasza wizualizacja 3D. Pokazuje rodzaj ruchu kamery i nie jest ofertą sprzedaży ani realizacją dla klienta. W Twoim filmie ruch kamery tworzy AI na podstawie Twoich zdjęć.')}</p>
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
      <img src={`${M}/okno-1920.jpg`} alt="" width="1920" height="1080" loading="lazy" />
      <div className="pf-truth__copy">
        <h2>{nb('Film ma się zgadzać z domem')}</h2>
        <p>{nb('Każde ujęcie porównujemy ze zdjęciem: układ, meble, okna i widok mają się zgadzać. Nie dodajemy mebli i nie poprawiamy wnętrz.')}</p>
        <p>{nb('Kiedy kamera się przesuwa, odsłania miejsca, których zdjęcie nie pokazało, na przykład podłogę za sofą albo to, co zasłania krzesło. Te fragmenty dorysowuje AI. Wskażemy je przed publikacją, a na filmie będzie napis, że ruch kamery stworzyła AI.')}</p>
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
