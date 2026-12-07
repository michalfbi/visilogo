import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { VIDEO_PATH } from '../pages/VideoPage';

/*
 * Home page band that invites to /filmy-na-social-media, drawn in that page's own look
 * (night ground, orange glow, Geist, phones playing our videos). Asked for by Michał, 7.12.2026.
 * Videos only load and play while the band is on screen; posters carry the prerendered HTML.
 */
const PHONES = ['f-porzucona', 'f-site', 'f-qr'];
const PLATFORMS = ['TikTok', 'Instagram Reels', 'Facebook', 'YouTube Shorts'];

const VideoPromo = () => {
  const band = useRef(null);

  useEffect(() => {
    const el = band.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const videos = [...el.querySelectorAll('video')];
    videos.forEach((v) => {
      v.muted = true;
    });
    const io = new IntersectionObserver(
      ([entry]) => videos.forEach((v) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="vpromo" ref={band} aria-labelledby="vpromo-title">
      <div className="vpromo__inner">
        <div className="vpromo__copy">
          <span className="vpromo__rec"><i />Nowa usługa</span>
          <h2 id="vpromo-title">
            Filmy na social media. <em>Robimy je za Ciebie.</em>
          </h2>
          <p className="vpromo__lead">
            Krótkie pionowe filmy na TikToka, Instagram, Facebooka i YouTube Shorts. Wymyślamy temat, montujemy z lektorem i napisami, publikujemy w czterech miejscach naraz. Ty tylko akceptujesz plan.
          </p>
          <ul className="vpromo__list">
            {PLATFORMS.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="vpromo__cta">
            <Link className="vpromo__btn vpromo__btn--or" to={VIDEO_PATH}>Zobacz filmy i pakiety</Link>
            <span className="vpromo__price">od 390 zł netto miesięcznie</span>
          </div>
        </div>
        <Link className="vpromo__stage" to={VIDEO_PATH} aria-label="Przejdź do oferty filmów na social media" tabIndex={-1}>
          {PHONES.map((id, i) => (
            <span className={`vpromo__phone vpromo__phone--${i + 1}`} key={id} aria-hidden="true">
              <video src={`/media/filmy/${id}.mp4`} poster={`/media/filmy/${id}.jpg`} muted loop playsInline preload="none" />
            </span>
          ))}
          <span className="vpromo__chip vpromo__chip--a" aria-hidden="true"><b />60 kl./s</span>
          <span className="vpromo__chip vpromo__chip--b" aria-hidden="true"><b />Lektor i napisy</span>
        </Link>
      </div>
    </section>
  );
};

export default VideoPromo;
