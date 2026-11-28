import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { googleReviews } from '../data/reviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING } from '../lib/site';

/*
 * Real Google reviews only.
 * 1. Live: Google Places API from the browser, when REACT_APP_GOOGLE_API_KEY and
 *    REACT_APP_GOOGLE_PLACE_ID are set at build time.
 * 2. Otherwise: three reviews copied word for word from the public profile (data/reviews.js),
 *    with the rating and the date it was read.
 */
const GOOGLE_PLACES_ENDPOINT = 'https://places.googleapis.com/v1/places';

const normalizeReview = (review, index) => {
  const author = review.authorAttribution || {};
  const text = typeof review.text === 'string' ? review.text : review.text?.text || review.originalText?.text;

  return {
    id: review.name || `google-${index}`,
    author: author.displayName || null,
    text: text || null,
  };
};

const loadFromPlaces = async (signal) => {
  const apiKey = process.env.REACT_APP_GOOGLE_API_KEY;
  const placeId = process.env.REACT_APP_GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  const response = await fetch(`${GOOGLE_PLACES_ENDPOINT}/${encodeURIComponent(placeId)}?languageCode=pl`, {
    headers: { 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': 'reviews,rating,userRatingCount' },
    signal,
  });
  if (!response.ok) throw new Error(`Google Places returned ${response.status}`);
  const data = await response.json();
  return { reviews: data.reviews || [], rating: data.rating, total: data.userRatingCount };
};

const fallback = {
  reviews: googleReviews,
  rating: GOOGLE_RATING.value,
  total: GOOGLE_RATING.count,
  asOf: GOOGLE_RATING.asOf,
};

const Reviews = () => {
  const [state, setState] = useState(fallback);

  useEffect(() => {
    const controller = new AbortController();

    loadFromPlaces(controller.signal)
      .then((result) => {
        const reviews = (result?.reviews || [])
          .map(normalizeReview)
          .filter((r) => r.text && r.author)
          .slice(0, 3);
        if (reviews.length === 3 && result.rating) {
          setState({ reviews, rating: Number(result.rating).toFixed(1).replace('.', ','), total: result.total, asOf: null });
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return (
    <section id="opinie" className="section section--s" aria-labelledby="reviews-title">
      <div className="container">
        <div className="head">
          <h2 id="reviews-title">Opinie klientów z Google</h2>
          <p className="lead">
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            {`Średnia ${state.rating} na 5 z ${state.total} opinii${state.asOf ? ` (stan na ${state.asOf})` : ''}. `}
            <a className="link" href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              Zobacz wszystkie w Google
            </a>
          </p>
        </div>
        <ul className="reviews">
          {state.reviews.map((review) => (
            <li key={review.id}>
              <blockquote>{`„${review.text}”`}</blockquote>
              <footer>
                <strong>{review.author}</strong>
                <span>opinia w Google</span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Reviews;
