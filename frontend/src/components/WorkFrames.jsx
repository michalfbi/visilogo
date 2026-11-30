import React from 'react';

/*
 * A screenshot inside a drawn browser window, and one inside a drawn phone.
 * The chrome is decoration: the address is repeated as a real link next to the frame.
 */
export const BrowserShot = ({ shot, domain, eager = false }) => (
  <figure className="shot shot--browser">
    <div className="shot__bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{domain}</span>
    </div>
    <img
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={shot.alt || ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  </figure>
);

export const PhoneShot = ({ shot }) => (
  <figure className="shot shot--phone">
    <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt || ''} loading="lazy" decoding="async" />
  </figure>
);
