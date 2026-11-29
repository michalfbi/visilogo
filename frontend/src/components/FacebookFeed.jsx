import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Facebook } from 'lucide-react';
import { nb } from '../lib/typo';
import { FACEBOOK_URL } from '../lib/site';
import { latestPost } from '../data/facebook';

/*
 * "Follow us on Facebook" with the newest post.
 * First paint shows our own copy of the post: nothing is requested from Facebook, so the
 * page stays fast and no third-party cookies are set. The live feed (Facebook Page Plugin)
 * loads only after the visitor asks for it; the choice is remembered in this browser and
 * can be undone with "Ukryj posty".
 */
const STORAGE_KEY = 'visilogo:facebook-feed';
const FRAME_HEIGHT = 620;

const remembered = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch (error) {
    return false;
  }
};

const remember = (on) => {
  try {
    if (on) window.localStorage.setItem(STORAGE_KEY, '1');
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // Private mode or blocked storage: the feed still works, it just is not remembered.
  }
};

const pluginSrc = (width) =>
  `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(FACEBOOK_URL)}&tabs=timeline&width=${width}&height=${FRAME_HEIGHT}&small_header=true&hide_cover=false&show_facepile=false&locale=pl_PL`;

const FacebookFeed = () => {
  const cardRef = useRef(null);
  const [frameWidth, setFrameWidth] = useState(0);

  const showFeed = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    const style = window.getComputedStyle(card);
    const inner = card.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    // The plugin renders between 180 and 500 px wide.
    setFrameWidth(Math.max(240, Math.min(500, Math.floor(inner))));
  }, []);

  // A visitor who already asked for the live feed gets it again, but only once the section is near the screen.
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !remembered() || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          showFeed();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [showFeed]);

  const live = frameWidth > 0;

  return (
    <section id="facebook" className="section section--band" aria-labelledby="facebook-title">
      <div className="container social">
        <div className="social__text">
          <h2 id="facebook-title">{nb('Obserwuj nas na Facebooku')}</h2>
          <p className="lead">
            {nb('Publikujemy tam krótkie porady o stronach dla lokalnych firm: ile kosztują, po czym poznać, że wymagają naprawy, i jak je przyspieszyć.')}
          </p>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            <Facebook size={18} aria-hidden="true" />
            Obserwuj na Facebooku
          </a>
        </div>

        <div className="fbcard" ref={cardRef}>
          {live ? (
            <>
              <iframe
                className="fbcard__frame"
                title="Najnowsze posty VisiLogo na Facebooku"
                src={pluginSrc(frameWidth)}
                width={frameWidth}
                height={FRAME_HEIGHT}
                loading="lazy"
                scrolling="no"
                allow="encrypted-media"
              />
              <div className="fbcard__foot">
                <p className="note">
                  {nb('Nie widzisz postów? Przeglądarka mogła je zablokować. ')}
                  <a className="link" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                    Otwórz stronę na Facebooku
                  </a>
                </p>
                <button
                  type="button"
                  className="link fbcard__off"
                  onClick={() => {
                    remember(false);
                    setFrameWidth(0);
                  }}
                >
                  Ukryj posty
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="fbcard__head">
                <img src="/favicon.svg" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <div>
                  <p className="fbcard__name">VisiLogo</p>
                  <p className="label">
                    <time dateTime={latestPost.dateTime}>{latestPost.date}</time>
                    {' · ostatni post na Facebooku'}
                  </p>
                </div>
              </div>
              <div className="fbcard__body">
                {latestPost.text.map((paragraph) => (
                  <p key={paragraph}>
                    {paragraph.split('\n').map((line) => (
                      <span key={line}>{nb(line)}</span>
                    ))}
                  </p>
                ))}
              </div>
              <div className="fbcard__foot">
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    remember(true);
                    showFeed();
                  }}
                >
                  Pokaż najnowsze posty
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
                <p className="note">
                  {nb('Po kliknięciu wczytamy posty prosto z Facebooka, który może zapisać swoje pliki cookies. ')}
                  <a className="link" href="/polityka-prywatnosci">
                    Szczegóły
                  </a>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default FacebookFeed;
