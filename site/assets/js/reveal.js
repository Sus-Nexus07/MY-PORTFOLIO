/**
 * Scroll-triggered subtle reveals using IntersectionObserver.
 * Never hides above-the-fold content, never hides before observer setup succeeds,
 * reveals passed/skipped elements on anchor jumps, reveals on focusin,
 * and disables motion immediately under prefers-reduced-motion.
 */

export function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (targets.length === 0) return;

  const media =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  if ((media && media.matches) || typeof window.IntersectionObserver !== 'function') {
    return;
  }

  let observer = null;

  const revealElement = (el) => {
    if (el.dataset.reveal !== 'visible') {
      el.dataset.reveal = 'visible';
    }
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
        rootMargin: '0px 0px -4% 0px',
        threshold: 0.02,
      }
    );
  } catch {
    return;
  }

  const revealVisibleOrPassed = () => {
    const thresholdY = window.innerHeight * 0.96;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    targets.forEach((el) => {
      if (el.dataset.reveal !== 'pending') return;
      const rect = el.getBoundingClientRect();
      if (atBottom || rect.top < thresholdY) {
        revealElement(el);
      }
    });
  };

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

  window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
  window.addEventListener('hashchange', revealVisibleOrPassed, { passive: true });

  if (media && typeof media.addEventListener === 'function') {
    media.addEventListener('change', () => {
      if (media.matches) {
        targets.forEach(revealElement);
      }
    });
  }
}
