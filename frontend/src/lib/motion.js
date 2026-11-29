/*
 * Motion for the "Punkt i linia" pass: scroll reveals and the hero glow.
 * Progressive by design. The prerendered page is fully visible; this script only hides
 * what is still below the screen, then shows it once as it scrolls in. Without it
 * (or with "reduce motion" on) nothing is hidden and nothing moves.
 */
const GROUPS = '.services__grid, .reviews, .local-grid, .steps, .plans';
const CLEANUP_MS = 1500;

const skip = () =>
  typeof window === 'undefined' ||
  /ReactSnap/i.test(window.navigator.userAgent) ||
  !('IntersectionObserver' in window) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer = null;

const reveal = (element) => {
  element.setAttribute('data-rv', 'in');
  // Once shown, drop the hooks so hover transitions are not delayed by the stagger.
  window.setTimeout(() => {
    element.removeAttribute('data-rv');
    element.removeAttribute('data-rv-i');
  }, CLEANUP_MS);
};

const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            reveal(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
  }
  return observer;
};

// A group (cards, steps, plans) reveals item by item; everything else reveals as one block.
const collect = (element, out) => {
  // Screen-reader-only headings have no box to scroll into view.
  if (element.matches('.visually-hidden')) return;
  if (element.matches(GROUPS)) {
    Array.from(element.children).forEach((child, index) => out.push([child, Math.min(index, 5)]));
  } else if (element.querySelector(GROUPS)) {
    Array.from(element.children).forEach((child) => collect(child, out));
  } else {
    out.push([element, 0]);
  }
};

const armReveals = () => {
  const main = document.getElementById('main');
  if (!main) return;
  document.documentElement.classList.add('motion');
  const io = getObserver();
  const fold = window.innerHeight * 0.94;
  const targets = [];
  main.querySelectorAll('.section > .container > *').forEach((element) => collect(element, targets));
  targets.forEach(([element, index]) => {
    if (element.hasAttribute('data-rv')) return;
    // What is already on screen stays as it is: no blink after the page has painted.
    if (element.getBoundingClientRect().top < fold) return;
    element.setAttribute('data-rv', '');
    if (index) element.setAttribute('data-rv-i', String(index));
    io.observe(element);
  });
};

// The one showpiece: the orange light in the hero follows the pointer and eases back home.
const armHeroGlow = () => {
  const panel = document.querySelector('.hero__panel');
  if (!panel || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const home = () => [panel.clientWidth * 0.92, panel.clientHeight];
  let [x, y] = home();
  let [targetX, targetY] = [x, y];
  let frame = 0;

  const paint = () => {
    panel.style.setProperty('--gx', `${x.toFixed(1)}px`);
    panel.style.setProperty('--gy', `${y.toFixed(1)}px`);
  };
  const tick = () => {
    x += (targetX - x) * 0.085;
    y += (targetY - y) * 0.085;
    paint();
    frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? window.requestAnimationFrame(tick) : 0;
  };
  const run = () => {
    if (!frame) frame = window.requestAnimationFrame(tick);
  };
  const onMove = (event) => {
    const box = panel.getBoundingClientRect();
    targetX = event.clientX - box.left;
    targetY = event.clientY - box.top;
    run();
  };
  const onLeave = () => {
    [targetX, targetY] = home();
    run();
  };

  paint();
  panel.setAttribute('data-glow', '');
  panel.addEventListener('pointermove', onMove, { passive: true });
  panel.addEventListener('pointerleave', onLeave, { passive: true });
  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    panel.removeEventListener('pointermove', onMove);
    panel.removeEventListener('pointerleave', onLeave);
  };
};

// Call once per mounted page. Returns a cleanup function.
export const armPage = () => {
  if (skip()) return () => {};
  let stopGlow = () => {};
  // Two frames: let the route settle and the scroll position reset before measuring.
  let frame = window.requestAnimationFrame(() => {
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      armReveals();
      stopGlow = armHeroGlow();
    });
  });
  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    stopGlow();
  };
};
