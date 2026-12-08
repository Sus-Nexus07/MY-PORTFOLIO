/**
 * Subtle warm-amber cursor spotlight for pointer-fine devices only.
 * Disabled automatically on coarse/touch pointers and under prefers-reduced-motion.
 */

export function initSpotlight() {
  if (typeof window.matchMedia !== 'function') return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let rafId = 0;
  let nextX = 0;
  let nextY = 0;
  let listening = false;

  const root = document.documentElement;
  const body = document.body;

  const commitFrame = () => {
    rafId = 0;
    root.style.setProperty('--mx', `${nextX}px`);
    root.style.setProperty('--my', `${nextY}px`);
  };

  const onPointerMove = (event) => {
    nextX = Math.round(event.clientX);
    nextY = Math.round(event.clientY);
    if (!rafId) {
      rafId = window.requestAnimationFrame(commitFrame);
    }
  };

  const syncMode = () => {
    const enabled = finePointer.matches && !reducedMotion.matches;
    if (enabled && !listening) {
      body.dataset.spotlight = 'active';
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      listening = true;
    } else if (!enabled) {
      delete body.dataset.spotlight;
      if (listening) {
        window.removeEventListener('pointermove', onPointerMove);
        listening = false;
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };

  syncMode();

  if (typeof finePointer.addEventListener === 'function') {
    finePointer.addEventListener('change', syncMode);
  }
  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', syncMode);
  }
}
