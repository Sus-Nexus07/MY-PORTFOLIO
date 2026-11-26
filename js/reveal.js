/**
 * Scroll-triggered subtle reveals using IntersectionObserver.
 * Never hides above-the-fold content, never hides before observer setup succeeds,
 * and disables motion immediately when prefers-reduced-motion is enabled.
 */

export function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (targets.length === 0) return;

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || typeof window.IntersectionObserver !== 'function') {
    return;
  }

  let observer = null;

  const revealElement = (el) => {
    el.dataset.reveal = 'visible';
    if (observer) {
      observer.unobserve(el);
    }
  };

  try {
    observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.05,
      }
    );
  } catch {
    return;
  }

  const viewportThreshold = window.innerHeight * 0.92;

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportThreshold) {
      el.dataset.reveal = 'visible';
      return;
    }

    el.dataset.reveal = 'pending';
    el.addEventListener(
      'focusin',
      () => {
        if (el.dataset.reveal === 'pending') {
          revealElement(el);
        }
      },
      { once: true }
    );
    observer.observe(el);
  });
}
