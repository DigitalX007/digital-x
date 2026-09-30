/**
 * Scroll animations:
 * - [data-reveal]: fades/slides in once when it enters the viewport (styles in global.css).
 * - [data-count]: counts up from 0 to data-count-to when visible. The final value is
 *   server-rendered, so no-JS and reduced-motion users simply see the real number.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatCount(el: HTMLElement, value: number) {
  const decimals = Number(el.dataset.countDecimals ?? 0);
  el.textContent = `${el.dataset.countPrefix ?? ''}${value.toFixed(decimals)}${el.dataset.countSuffix ?? ''}`;
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.countTo);
  const duration = 1400;
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    formatCount(el, target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function init() {
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const countEls = document.querySelectorAll<HTMLElement>('[data-count]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (el.hasAttribute('data-count')) countUp(el);
        else el.classList.add('is-visible');
        observer.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  revealEls.forEach((el) => observer.observe(el));
  countEls.forEach((el) => {
    formatCount(el, 0);
    observer.observe(el);
  });
}

init();
