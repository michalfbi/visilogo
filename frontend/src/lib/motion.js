/*
 * Page motion. Since 16.12.2026 only the reading-progress line under the top edge is left:
 * scroll reveals and the hero glow that followed the pointer were removed, because both
 * read as template effects. Nothing is hidden and the page reads the same without scripts.
 */
const skip = () =>
  typeof window === 'undefined' ||
  /ReactSnap/i.test(window.navigator.userAgent) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A thin line under the top edge that fills as the page is read.
let progressBound = false;
const armProgress = () => {
  if (progressBound) return;
  progressBound = true;
  let frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.body.style.setProperty('--scroll', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
};

// Call once per mounted page. Returns a cleanup function.
export const armPage = () => {
  if (skip()) return () => {};
  // Two frames: let the route settle and the scroll position reset before measuring.
  let frame = window.requestAnimationFrame(() => {
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      // Sections no longer fade in on scroll and the hero has no pointer glow (16.12.2026):
      // both read as template effects, so only the reading-progress line is left.
      armProgress();
    });
  });
  return () => {
    if (frame) window.cancelAnimationFrame(frame);
  };
};
