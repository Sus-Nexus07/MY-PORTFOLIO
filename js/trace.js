/**
 * Subtle hero request-trace progression for `GET /richard 200 OK`.
 * Static HTML already displays full trace content; animation is strictly
 * cosmetic and disabled when prefers-reduced-motion is active.
 */

export function initHeroTrace(tracePanel) {
  if (!tracePanel) return;

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    return;
  }

  const lines = Array.from(tracePanel.querySelectorAll('.trace-line'));
  if (lines.length === 0) return;

  let step = 0;
  tracePanel.dataset.traceActive = 'true';

  const highlightNext = () => {
    lines.forEach((line, idx) => {
      line.classList.toggle('trace-line--active', idx === step);
    });
    step += 1;
    if (step < lines.length) {
      window.setTimeout(highlightNext, 380);
    } else {
      window.setTimeout(() => {
        lines.forEach((line, idx) => {
          line.classList.toggle('trace-line--active', idx === 0);
        });
      }, 450);
    }
  };

  window.setTimeout(highlightNext, 220);
}
