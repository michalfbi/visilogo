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

const Hero = () => {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    // React does not always write the muted attribute, and browsers only autoplay muted video.
    v.muted = true;
    if (PRERENDER) return;
    // The film covers the screen, so on tall phones its width follows from the height.
    const box = v.parentElement;
    v.src = `${M}/dom-${pickSize([1280, 1920, 2880], Math.max(box.offsetWidth, (box.offsetHeight * 16) / 9))}.mp4`;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = video.current;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="pf-hero">
      <img className="pf-hero__film" src={`${M}/dom-1920.jpg`} srcSet={`${M}/dom-1280.jpg 1280w, ${M}/dom-1920.jpg 1920w, ${M}/dom-2880.jpg 2880w`} sizes="max(100vw, 178vh)" alt="" fetchPriority="high" />
      <video ref={video} className="pf-hero__film" muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true" tabIndex={-1} />
      <div className="pf-hero__copy">
        <h1>
          <span>{nb('Pokaż dom w ruchu.')}</span> <span>{nb('Wystarczą zdjęcia z ogłoszenia.')}</span>
        </h1>
        <div className="pf-hero__row">
          <p>{nb('Dla biur nieruchomości i agentów. Ze zdjęć, które już masz, robimy półminutowy film z płynnym przejazdem kamery przez wnętrza.')}</p>
          <div className="pf-hero__act">
            <a className="pf-btn pf-btn--lamp" href="#zamow">Zapytaj o film</a>
            <span>od 199 zł za film</span>
          </div>
        </div>
      </div>
      <button type="button" className="pf-hero__pause" onClick={toggle} aria-label={playing ? 'Zatrzymaj film w tle' : 'Odtwórz film w tle'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M8 5v14M16 5v14" /> : <path d="M8 5l11 7-11 7z" />}</svg>
      </button>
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

    <Hero />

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
