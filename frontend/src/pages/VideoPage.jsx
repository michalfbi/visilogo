import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { crumbSchema } from '../lib/schema';
import { PHONE_DISPLAY, PHONE_HREF, SITE_URL } from '../lib/site';
import { trackFilmPlay, trackPlanClick, trackVideoPage } from '../lib/tracking';
import { sendLead } from '../lib/leads';
import { HONEYPOT_NAME, useSpamGuard } from '../lib/spamGuard';
import ConsentCheckbox from '../components/ConsentCheckbox';
import PrivacyNote from '../components/PrivacyNote';
import '../styles/filmy.css';

/*
 * /filmy-na-social-media: short-form video for clients (TikTok, Reels, Facebook, Shorts).
 * Asked for by Michał on 7.12.2026 as a subpage that feels like a separate site: its own dark,
 * animated look, VisiLogo colours and logo, and a clear way back to the home page.
 * Layout.jsx renders this route without the site nav and footer (STANDALONE_PATHS).
 * Everything is visible without JavaScript; motion is added in effects and stops under reduced motion.
 */

export const VIDEO_PATH = '/filmy-na-social-media';
const M = '/media/filmy';

// The client block shows ŁadujRower.pl materials. Off until the client agrees (Michał, 7.12.2026).
// To switch it on, put the lr-*.webp files back in public/media/filmy/ (copies: project files filmy-usluga/podglad/media).
const SHOW_CLIENT = false;

const FILMS = [
  { id: 'f-site', title: 'Co Google wie o Twojej stronie', desc: 'Wpisz site: i nazwę strony.' },
  { id: 'f-porzucona', title: 'Strona wygląda na porzuconą', desc: 'Trzy rzeczy, po których klient wychodzi.' },
  { id: 'f-oferta', title: 'Oferta świąteczna w Google', desc: 'Wpis z ofertą w Profilu Firmy.' },
  { id: 'f-qr', title: 'Kod QR w 10 sekund', desc: 'Prosto z przeglądarki Chrome.' },
  { id: 'f-opinie', title: 'Link do opinii Google', desc: 'Jak prosić klientów o opinię.' },
  { id: 'f-wame', title: 'Link do WhatsAppa', desc: 'Klient pisze jednym kliknięciem.' },
];

const WHY = [
  { n: '17–25 s', title: 'Krótko i do rzeczy', text: 'Jedna myśl na film. Od pierwszej sekundy widać, o czym jest i dlaczego warto obejrzeć do końca.' },
  { n: '4 w 1', title: 'Jeden film, cztery miejsca', text: 'Ten sam film planujemy na TikToku, Instagramie, Facebooku i YouTube Shorts, o tej samej godzinie.' },
  { n: '0 h', title: 'Twojego montażu', text: 'Nie uczysz się programów ani trendów. Dostajesz plan do akceptacji, a potem gotowe publikacje.' },
];

const STEPS = [
  { title: 'Temat', text: 'Wybieramy jedną konkretną rzecz z Twojej branży.' },
  { title: 'Scenariusz', text: 'Hak w pierwszej sekundzie, problem, rozwiązanie.' },
  { title: 'Obraz i lektor', text: 'Animacje ekranów, Twoje nagrania, głos lektora.' },
  { title: 'Montaż', text: '60 klatek na sekundę, napisy na środku kadru, muzyka.' },
  { title: 'Publikacja', text: 'Opis, hashtagi i termin w czterech serwisach.' },
];

const INSIDE = [
  { k: '9:16', title: 'Pion, pełny ekran', text: 'Format pod telefon, 1080×1920, płynne 60 klatek na sekundę.' },
  { k: 'Aa', title: 'Duże napisy na środku', text: 'Po 2–3 słowa, czytelne nawet bez dźwięku.' },
  { k: 'Lektor', title: 'Głos i muzyka', text: 'Lektor albo Twój głos, podkład ściszany pod mową.' },
  { k: '#', title: 'Opis i hashtagi', text: 'Gotowy tekst pod film na każdą platformę.' },
  { k: '4×', title: 'Publikacja', text: 'TikTok, Reels, Facebook i Shorts w jednym terminie.' },
  { k: '✓', title: 'Twoja akceptacja', text: 'Nic nie wychodzi bez Twojej zgody na plan.' },
];

// Net monthly prices decided by Michał on 7.12.2026 ("what clients will really pay"),
// from the pricing analysis: Polish agencies ask 600–2000 zł for 4 reels and 1100–3000 zł for 8.
const PLANS = [
  { name: 'Próba', films: 2, price: '390', value: 390, items: ['2 filmy pionowe z napisami i muzyką', 'Publikacja na TikToku i Instagramie', 'Opis i hashtagi do każdego filmu'] },
  { name: 'Start', films: 4, price: '690', value: 690, items: ['4 filmy, jeden w tygodniu', 'Lektor w każdym filmie', 'Publikacja w czterech serwisach', 'Plan miesiąca do akceptacji'] },
  { name: 'Regularnie', films: 8, price: '1 290', value: 1290, lead: true, items: ['8 filmów, dwa w tygodniu', 'Wszystko z pakietu Start', 'Montaż z Twoich nagrań, jeśli je masz', 'Raport miesięczny: wyświetlenia i obserwujący'] },
  { name: 'Codziennie', films: 12, price: '1 790', value: 1790, items: ['12 filmów, trzy w tygodniu', 'Wszystko z pakietu Regularnie', 'Rozmowa o wynikach co miesiąc', 'Plan tematów na trzy miesiące do przodu'] },
];

const FAQS = [
  { q: 'Czy muszę coś nagrywać?', a: 'Nie. Wiele filmów robimy z animacji ekranów, grafik i lektora. Jeśli masz nagrania z firmy, wplatamy je w montaż.' },
  { q: 'Czy muszę pokazywać twarz?', a: 'Nie. Filmy z lektorem i animacjami działają bez osoby w kadrze.' },
  { q: 'Kto publikuje filmy?', a: 'My. Planujemy je na Twoich kontach w ustalone dni i godziny, po Twojej akceptacji planu.' },
  { q: 'Czy w pakiecie są płatne reklamy?', a: 'Nie. Budżet na reklamy jest osobno. Możemy pomóc go ustawić.' },
];

const CLIENT_COLS = [
  [['lr-post-1-start', 'Post: Ty odpoczywasz, rower się ładuje'], ['lr-relacja-1-dla-lokali', 'Relacja dla właścicieli lokali'], ['lr-slajd-2', 'Slajd karuzeli: znajdź punkt na mapie']],
  [['lr-slajd-1', 'Slajd karuzeli: jak naładować e-rower w trasie'], ['lr-post-3-dla-lokali', 'Post dla lokali: masz gniazdko, masz nowych gości'], ['lr-relacja-2-mapa-punktow', 'Relacja: gdzie naładować rower']],
  [['lr-post-2-jak-to-dziala', 'Post: cztery kroki do naładowanego roweru'], ['lr-slajd-3', 'Slajd karuzeli: zapytaj obsługę o ładowanie'], ['lr-post-5-bez-aplikacji', 'Post: bez aplikacji, bez konta']],
];

const MARQUEE = ['TikTok', 'Instagram Reels', 'Facebook', 'YouTube Shorts', 'Lektor', 'Napisy', '60 kl./s', 'Montaż'];
const SUBS = ['Wpisz', 'site:', 'i adres', 'to, co', 'Google wie', 'Popraw', 'tytuł', 'VisiLogo'];
const WAVE = Array.from({ length: 150 }, (_, i) => 2 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.13)) * 16);

const Mark = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="15" fill="#16181f" />
    <path d="M9 16h11.6l8.9 22.6L38.4 16H50L35 49H24z" fill="#fff" />
    <circle cx="50.5" cy="43.5" r="5.5" fill="#ff7a1a" />
  </svg>
);

const Speaker = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" />
    <path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12" />
  </svg>
);

const Phone = ({ id, className = '', autoPlay = false }) => (
  <div className={`fsm-phone ${className}`}>
    <video
      src={`${M}/${id}.mp4`}
      poster={`${M}/${id}.jpg`}
      muted
      loop
      playsInline
      autoPlay={autoPlay}
      preload={autoPlay ? 'auto' : 'none'}
    />
  </div>
);

const UNSURE = 'Jeszcze nie wiem';
const planLabel = (p) => `${p.name}: ${p.films} ${p.films < 5 ? 'filmy' : 'filmów'}, od ${p.price} zł netto / mies.`;

/*
 * Short inquiry form for this page (measurement spec, 7.12.2026): name, line of business,
 * phone or e-mail, the plan (filled from the clicked button), optional marketing consent.
 * Goes to the same Make webhook as every form, with form_type "filmy" and usluga "filmy";
 * sendLead fires Lead with the same event_id, only after cookie consent for ads.
 */
const VideoLeadForm = ({ plan, setPlan }) => {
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
    const business = form.business.value.trim();
    const contact = form.contact.value.trim();
    if (!name || !business || !contact) {
      setStatus('invalid');
      return;
    }
    const isEmail = contact.includes('@');
    const chosen = PLANS.find((p) => p.name === plan);
    const pakiet = chosen ? planLabel(chosen) : UNSURE;
    setStatus('loading');
    try {
      await sendLead({
        form_type: 'filmy',
        form_location: 'Podstrona filmy na social media',
        usluga: 'filmy',
        need: 'Filmy na social media',
        name,
        phone: isEmail ? '' : contact,
        email: isEmail ? contact : '',
        branza: business,
        pakiet,
        message: [`Usługa: filmy na social media`, `Pakiet: ${pakiet}`, `Branża: ${business}`].join('\n'),
        marketing_consent: marketingConsent,
        track_extra: { pakiet: chosen ? chosen.name : UNSURE, ...(chosen && { value: chosen.value, currency: 'PLN' }) },
      });
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="fsm-form fsm-form--done" role="status">
        <h3>Zgłoszenie wysłane</h3>
        <p>Dziękujemy. W ciągu jednego dnia roboczego odezwiemy się z trzema pierwszymi tematami filmów dla Twojej firmy.</p>
        <a className="fsm-btn" href={PHONE_HREF}>{`Pilne? Zadzwoń: ${PHONE_DISPLAY}`}</a>
      </div>
    );
  }

  return (
    <form className="fsm-form" onSubmit={submit} noValidate>
      {status === 'invalid' && <p className="fsm-form__alert" role="alert">Podaj imię, czym zajmuje się firma i telefon albo e-mail.</p>}
      {status === 'error' && <p className="fsm-form__alert" role="alert">{`Nie udało się wysłać. Spróbuj ponownie albo zadzwoń: ${PHONE_DISPLAY}.`}</p>}
      <div className="fsm-form__row">
        <label className="fsm-field">
          <span>Imię *</span>
          <input name="name" type="text" autoComplete="name" required placeholder="np. Anna" disabled={busy} />
        </label>
        <label className="fsm-field">
          <span>Telefon lub e-mail *</span>
          <input name="contact" type="text" autoComplete="tel" required placeholder="np. 500 600 700" disabled={busy} />
        </label>
      </div>
      <label className="fsm-field">
        <span>Czym zajmuje się Twoja firma? *</span>
        <input name="business" type="text" required placeholder="np. salon fryzjerski w Kielcach" disabled={busy} />
      </label>
      <label className="fsm-field">
        <span>Pakiet</span>
        <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value)} disabled={busy}>
          {PLANS.map((p) => <option key={p.name} value={p.name}>{planLabel(p)}</option>)}
          <option value={UNSURE}>{UNSURE}</option>
        </select>
      </label>
      <input className="visually-hidden" type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="fsm-form__consent">
        <ConsentCheckbox marketingConsent={marketingConsent} setMarketingConsent={setMarketingConsent} disabled={busy} />
      </div>
      <button className="fsm-btn fsm-btn--or fsm-form__submit" type="submit" disabled={busy}>
        {busy ? 'Wysyłanie…' : 'Wyślij zgłoszenie'}
      </button>
      <div className="fsm-form__note"><PrivacyNote /></div>
    </form>
  );
};

const VideoPage = () => {
  const root = useRef(null);
  const feed = useRef(null);
  const timecode = useRef(null);
  const [plan, setPlan] = useState('Regularnie');

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    // React does not always write the muted attribute, and browsers only autoplay muted video.
    el.querySelectorAll('video').forEach((v) => {
      v.muted = true;
      if (v.autoplay && !reduce) v.play().catch(() => {});
    });

    trackVideoPage();
    el.classList.add('fsm--js');
    requestAnimationFrame(() => el.classList.add('fsm--in'));

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          reveal.unobserve(e.target);
        }
      }),
      { threshold: 0.12 },
    );
    el.querySelectorAll('.fsm-rv').forEach((n) => reveal.observe(n));
    cleanups.push(() => reveal.disconnect());

    const feedVideos = feed.current ? [...feed.current.querySelectorAll('video')] : [];
    const player = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting && !reduce) e.target.play().catch(() => {});
        else e.target.pause();
      }),
      { threshold: 0.6 },
    );
    feedVideos.forEach((v) => player.observe(v));
    cleanups.push(() => player.disconnect());

    if (!reduce) {
      const steps = [...el.querySelectorAll('.fsm-steps li')];
      const t0 = performance.now();
      let raf = 0;
      const tick = (now) => {
        const p = ((now - t0) % 9000) / 9000;
        if (timecode.current) timecode.current.textContent = `00:${String(Math.floor(p * 22)).padStart(2, '0')}`;
        const k = Math.min(4, Math.floor(p * 5));
        steps.forEach((s, i) => s.classList.toggle('is-on', i <= k));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const toggleSound = (event) => {
    const video = event.currentTarget.parentElement.querySelector('video');
    const turnOn = video.muted;
    feed.current.querySelectorAll('video').forEach((v) => {
      v.muted = true;
    });
    video.muted = !turnOn;
    if (turnOn) {
      const film = FILMS.find((f) => video.src.includes(`${f.id}.mp4`));
      trackFilmPlay(film ? film.title : 'film');
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const scrollFeed = (dir) => {
    const card = feed.current?.querySelector('.fsm-reel');
    if (card) feed.current.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: 'smooth' });
  };

  return (
    <div className="fsm" ref={root}>
      <Seo
        title="Filmy na TikToka, Instagram i Facebooka dla firm | VisiLogo"
        description="Krótkie pionowe filmy dla firm: pomysł, scenariusz, lektor, montaż i publikacja na TikToku, Instagramie, Facebooku i YouTube Shorts. Ty akceptujesz plan, resztą zajmuje się VisiLogo."
        path={VIDEO_PATH}
        jsonLd={[
          crumbSchema([{ name: 'Filmy na social media', path: VIDEO_PATH }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Filmy na social media',
            serviceType: 'Produkcja krótkich filmów na TikTok, Instagram Reels, Facebook i YouTube Shorts',
            url: `${SITE_URL}${VIDEO_PATH}`,
            provider: { '@id': `${SITE_URL}/#firma` },
            areaServed: 'PL',
          },
        ]}
      />

      <header className="fsm-nav">
        <Link className="fsm-logo" to="/" aria-label="VisiLogo, strona główna">
          <Mark />
          <span>VisiLogo</span>
          <small>Filmy na social media</small>
        </Link>
        <nav className="fsm-nav__links" aria-label="Sekcje">
          <a href="#jak">Jak to robimy</a>
          <a href="#przyklady">Przykłady</a>
          {SHOW_CLIENT && <a href="#realizacja">Realizacja</a>}
          <a href="#pakiety">Pakiety</a>
        </nav>
        <div className="fsm-nav__end">
          <Link className="fsm-back" to="/">
            <span aria-hidden="true">←</span> Strona główna
          </Link>
          <a className="fsm-btn fsm-btn--or fsm-nav__cta" href="#kontakt">Zamów film</a>
        </div>
      </header>

      <main>
        <section className="fsm-band fsm-hero">
          <div className="fsm-wrap">
            <span className="fsm-rec"><i />Produkcja krótkich filmów dla firm</span>
            <h1>
              Twoja firma w rolkach. <em>Bez Twojego czasu.</em>
            </h1>
            <p className="fsm-lead">
              Wymyślamy, montujemy i publikujemy krótkie pionowe filmy na TikToka, Instagram, Facebooka i YouTube Shorts. Ty akceptujesz plan, resztą zajmujemy się my.
            </p>
            <div className="fsm-cta">
              <a className="fsm-btn fsm-btn--or" href="#pakiety">Zobacz pakiety</a>
              <a className="fsm-btn" href="#przyklady">Obejrzyj przykłady</a>
            </div>
            <div className="fsm-stage" aria-hidden="true">
              <span className="fsm-chip fsm-c1"><b />TikTok</span>
              <span className="fsm-chip fsm-c2"><b />Instagram Reels</span>
              <span className="fsm-chip fsm-c3"><b />YouTube Shorts</span>
              <span className="fsm-chip fsm-c4"><b />Facebook</span>
              <Phone id="f-porzucona" className="fsm-p1" autoPlay />
              <Phone id="f-site" className="fsm-p2" autoPlay />
              <Phone id="f-qr" className="fsm-p3" autoPlay />
            </div>
          </div>
        </section>

        <div className="fsm-marq" aria-hidden="true">
          <div>
            {[...MARQUEE, ...MARQUEE].map((w, i) => <span key={`${w}-${i}`}>{w}</span>)}
          </div>
        </div>

        <section className="fsm-band">
          <div className="fsm-wrap">
            <h2 className="fsm-rv">Klienci przewijają. Zatrzymuje ich pierwsza sekunda.</h2>
            <p className="fsm-lead fsm-rv fsm-gap">
              Krótkie filmy to dziś najtańszy sposób, żeby lokalna firma pokazała się ludziom, którzy jeszcze jej nie znają. Kłopot w tym, że regularne nagrywanie, montaż i publikowanie zabierają kilka godzin w tygodniu.
            </p>
            <div className="fsm-why">
              {WHY.map((c) => (
                <div className="fsm-card fsm-rv" key={c.title}>
                  <span className="fsm-n">{c.n}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fsm-band fsm-edit" id="jak">
          <div className="fsm-wrap">
            <h2 className="fsm-rv">Tak powstaje każdy film</h2>
            <p className="fsm-lead fsm-rv fsm-gap">
              Ten sam proces, którym robimy codzienną serię porad VisiLogo. Głowica poniżej przechodzi przez jeden film od początku do końca.
            </p>
            <div className="fsm-tl fsm-rv" aria-hidden="true">
              <div className="fsm-tl__top">
                <span>visilogo-porada.mp4 · 1080×1920 · 60 kl./s</span>
                <span ref={timecode}>00:00</span>
              </div>
              <div className="fsm-ruler"><span>0 s</span><span>5 s</span><span>10 s</span><span>15 s</span><span>20 s</span></div>
              <div className="fsm-trk fsm-trk--v">
                <span>Obraz</span>
                <div className="fsm-lane">
                  <i className="fsm-clip" style={{ left: 0, width: '22%' }}>Hak</i>
                  <i className="fsm-clip" style={{ left: '23%', width: '30%' }}>Problem</i>
                  <i className="fsm-clip" style={{ left: '54%', width: '28%' }}>Rozwiązanie</i>
                  <i className="fsm-clip" style={{ left: '83%', width: '17%' }}>Logo</i>
                </div>
              </div>
              <div className="fsm-trk fsm-trk--a">
                <span>Lektor</span>
                <div className="fsm-lane">
                  <i className="fsm-clip" style={{ left: '1%', width: '90%' }}>
                    <svg viewBox="0 0 300 20" preserveAspectRatio="none">
                      {WAVE.map((h, i) => <rect key={i} x={i * 2} y={10 - h / 2} width="1.2" height={h} fill="#dfe5ff" />)}
                    </svg>
                  </i>
                </div>
              </div>
              <div className="fsm-trk fsm-trk--m">
                <span>Muzyka</span>
                <div className="fsm-lane"><i className="fsm-clip" style={{ left: 0, width: '100%' }}>Podkład, ściszany pod lektorem</i></div>
              </div>
              <div className="fsm-trk fsm-trk--s">
                <span>Napisy</span>
                <div className="fsm-lane">
                  {SUBS.map((s, i) => <i key={s} className="fsm-clip" style={{ left: `${2 + i * 12}%`, width: '10.5%' }}>{s}</i>)}
                </div>
              </div>
              <div className="fsm-head" />
            </div>
            <ol className="fsm-steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <b>{s.title}</b>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fsm-band" id="przyklady">
          <div className="fsm-wrap">
            <div className="fsm-feedbar">
              <div>
                <h2 className="fsm-rv">Przykłady z naszego profilu</h2>
                <p className="fsm-lead fsm-rv fsm-gap-s">Filmy z codziennej serii porad VisiLogo. Kliknij głośnik, żeby włączyć dźwięk.</p>
              </div>
              <div className="fsm-arrows">
                <button type="button" onClick={() => scrollFeed(-1)} aria-label="Poprzedni film">←</button>
                <button type="button" onClick={() => scrollFeed(1)} aria-label="Następny film">→</button>
              </div>
            </div>
            <div className="fsm-feed" ref={feed}>
              {FILMS.map((f) => (
                <article className="fsm-reel" key={f.id}>
                  <div className="fsm-phone">
                    <video src={`${M}/${f.id}.mp4`} poster={`${M}/${f.id}.jpg`} muted loop playsInline preload="none" />
                    <button className="fsm-snd" type="button" onClick={toggleSound} aria-label={`Włącz lub wyłącz dźwięk: ${f.title}`}>
                      <Speaker />
                    </button>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {SHOW_CLIENT && (
          <section className="fsm-band fsm-client" id="realizacja">
            <div className="fsm-wrap fsm-cgrid">
              <div>
                <span className="fsm-tag fsm-rv">
                  <img src={`${M}/lr-logo.webp`} alt="ŁadujRower.pl" width="120" height="30" />
                  Realizacja dla klienta
                </span>
                <h2 className="fsm-rv">ŁadujRower.pl: <span>media społecznościowe od zera</span></h2>
                <p className="fsm-lead fsm-rv fsm-gap">
                  Sieć punktów ładowania rowerów elektrycznych na Lubelszczyźnie. Przygotowaliśmy komplet do startu na trzech platformach, w barwach marki.
                </p>
                <ul className="fsm-done">
                  <li>Profile na Instagramie, Facebooku i TikToku: zdjęcia, okładka, opisy</li>
                  <li>6 postów z opisami dla rowerzystów i właścicieli lokali</li>
                  <li>3 relacje i karuzela „Jak naładować e-rower w trasie” na TikToka</li>
                  <li>3 scenariusze krótkich filmów i plan publikacji na pierwsze dwa tygodnie</li>
                </ul>
              </div>
              <div className="fsm-wall fsm-rv" role="group" aria-label="Grafiki przygotowane dla ŁadujRower.pl">
                {CLIENT_COLS.map((col, ci) => (
                  <div className="fsm-col" key={ci}>
                    {col.map(([file, alt]) => (
                      <img key={file} src={`${M}/${file}.webp`} alt={alt} loading="lazy" width="720" height={file.includes('post') ? 900 : 1280} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="fsm-band">
          <div className="fsm-wrap">
            <h2 className="fsm-rv">Co jest w każdym filmie</h2>
            <div className="fsm-inside">
              {INSIDE.map((c) => (
                <div key={c.title}>
                  <i>{c.k}</i>
                  <b>{c.title}</b>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fsm-band fsm-edit" id="pakiety">
          <div className="fsm-wrap">
            <h2 className="fsm-rv">Pakiety miesięczne</h2>
            <p className="fsm-lead fsm-rv fsm-gap">
              Stała kwota co miesiąc. Ceny netto, doliczamy 23% VAT.
            </p>
            <div className="fsm-plans">
              {PLANS.map((p) => (
                <div className={`fsm-plan fsm-rv${p.lead ? ' fsm-plan--lead' : ''}`} key={p.name}>
                  <h3>{p.name}</h3>
                  <p className="fsm-price"><small>od</small> <span>{p.price}</span><small>zł / mies. netto</small></p>
                  <p className="fsm-plan__meta">{`${p.films} ${p.films < 5 ? 'filmy' : 'filmów'} w miesiącu`}</p>
                  <ul>
                    {p.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                  <a
                    className={`fsm-btn${p.lead ? ' fsm-btn--or' : ''}`}
                    href="#kontakt"
                    onClick={() => {
                      setPlan(p.name);
                      trackPlanClick(p.name, p.value);
                    }}
                  >
                    Zamów pakiet
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fsm-band">
          <div className="fsm-wrap">
            <h2 className="fsm-rv fsm-center">Pytania</h2>
            <div className="fsm-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="fsm-band fsm-end" id="kontakt">
          <div className="fsm-wrap fsm-end__grid">
            <div className="fsm-end__copy">
              <h2 className="fsm-rv">Pierwszy film zrobimy w tym tygodniu</h2>
              <p className="fsm-lead fsm-rv">
                Napisz, czym zajmuje się Twoja firma. W ciągu jednego dnia roboczego zaproponujemy trzy pierwsze tematy i potwierdzimy pakiet.
              </p>
              <div className="fsm-cta fsm-cta--start">
                <a className="fsm-btn" href={PHONE_HREF}>{`Wolisz zadzwonić? ${PHONE_DISPLAY}`}</a>
              </div>
            </div>
            <VideoLeadForm plan={plan} setPlan={setPlan} />
          </div>
        </section>
      </main>

      <footer className="fsm-foot">
        <Link className="fsm-back" to="/">
          <span aria-hidden="true">←</span> Wróć na stronę główną VisiLogo
        </Link>
        <span>VisiLogo, Kielce, województwo świętokrzyskie</span>
        <Link to="/filmy-dla-nieruchomosci">Filmy dla nieruchomości</Link>
        <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
      </footer>
    </div>
  );
};

export default VideoPage;
