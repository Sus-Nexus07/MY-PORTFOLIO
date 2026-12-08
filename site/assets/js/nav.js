/**
 * Active section scroll-spy for primary navigation.
 * Updates aria-current="location" on the active nav link and keeps
 * horizontally scrollable mobile nav chips centered without moving vertical scroll.
 */

export function initNavSpy() {
  const nav = document.querySelector('.rail-nav');
  const links = Array.from(document.querySelectorAll('.rail-nav__link[href^="#"]'));
  if (!nav || links.length === 0) return;

  const entries = links
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  if (entries.length === 0) return;

  let activeId = entries[0].id;

  const setActive = (id) => {
    if (!id) return;
    activeId = id;
    entries.forEach((entry) => {
      if (entry.id === id) {
        entry.link.setAttribute('aria-current', 'location');
        if (nav.scrollWidth > nav.clientWidth) {
          const left =
            entry.link.offsetLeft - nav.clientWidth / 2 + entry.link.offsetWidth / 2;
          nav.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
        }
      } else {
        entry.link.removeAttribute('aria-current');
      }
    });
  };

  entries.forEach((entry) => {
    entry.link.addEventListener('click', () => {
      setActive(entry.id);
    });
  });

  if (typeof window.IntersectionObserver !== 'function') {
    return;
  }

  const visibleRatios = new Map();

  const pickBestSection = () => {
    const doc = document.documentElement;
    const atBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 24;
    if (atBottom) {
      setActive(entries[entries.length - 1].id);
      return;
    }

    let bestId = activeId;
    let bestScore = -1;
    entries.forEach((entry) => {
      const ratio = visibleRatios.get(entry.id) || 0;
      if (ratio > bestScore) {
        bestScore = ratio;
        bestId = entry.id;
      }
    });

    if (bestScore > 0) {
      setActive(bestId);
    }
  };

  const observer = new window.IntersectionObserver(
    (obsEntries) => {
      obsEntries.forEach((item) => {
        visibleRatios.set(item.target.id, item.isIntersecting ? item.intersectionRatio : 0);
      });
      pickBestSection();
    },
    {
      rootMargin: '-18% 0px -48% 0px',
      threshold: [0, 0.15, 0.35, 0.6],
    }
  );

  entries.forEach((entry) => observer.observe(entry.section));
  window.addEventListener('scroll', pickBestSection, { passive: true });
}
