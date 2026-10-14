/**
 * Scroll animations (styles and timings in global.css / theme.css):
 * - [data-reveal]: fades/slides in once when it enters the viewport. Variants via the
 *   attribute value: "left" | "right" | "scale" | "fade". Elements that appear together
 *   are staggered automatically unless they set their own --reveal-delay.
 * - [data-count]: counts up from 0 to data-count-to (+ data-count-decimals/-prefix/-suffix).
 * - [data-count-text]: counts up the first number inside its text, e.g. "+180%", "3.4x", "20 hrs".
 * Final values are server-rendered, so no-JS and reduced-motion visitors see the real numbers.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAGGER_MS = 80;
const STAGGER_MAX_MS = 400;
const COUNT_MS = 1400;

function animateNumber(target: number, render: (value: number) => void) {
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / COUNT_MS, 1);
    render(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function formatCount(el: HTMLElement, value: number) {
  const decimals = Number(el.dataset.countDecimals ?? 0);
  el.textContent = `${el.dataset.countPrefix ?? ''}${value.toFixed(decimals)}${el.dataset.countSuffix ?? ''}`;
}

/** Split "+180%" into ["+", 180, "%", 0 decimals]. Returns null when there is no number. */
function parseNumberText(text: string) {
  const match = text.match(/(\d+(?:\.\d+)?)/);
  if (!match || match.index === undefined) return null;
  return {
    before: text.slice(0, match.index),
    value: Number(match[1]),
    after: text.slice(match.index + match[1].length),
    decimals: match[1].split('.')[1]?.length ?? 0,
  };
}

function startCount(el: HTMLElement) {
  if (el.hasAttribute('data-count')) {
    animateNumber(Number(el.dataset.countTo), (v) => formatCount(el, v));
    return;
  }
  const parsed = parseNumberText(el.dataset.countFinal ?? '');
  if (parsed) animateNumber(parsed.value, (v) => (el.textContent = `${parsed.before}${v.toFixed(parsed.decimals)}${parsed.after}`));
}

function init() {
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const countEls = document.querySelectorAll<HTMLElement>('[data-count], [data-count-text]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        if (el.matches('[data-count], [data-count-text]')) {
          startCount(el);
          continue;
        }
        if (!el.style.getPropertyValue('--reveal-delay')) {
          el.style.setProperty('--reveal-delay', `${Math.min(batch * STAGGER_MS, STAGGER_MAX_MS)}ms`);
        }
        batch++;
        el.classList.add('is-visible');
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  revealEls.forEach((el) => observer.observe(el));
  countEls.forEach((el) => {
    if (el.hasAttribute('data-count')) formatCount(el, 0);
    else {
      const final = el.textContent?.trim() ?? '';
      const parsed = parseNumberText(final);
      if (!parsed) return;
      el.dataset.countFinal = final;
      el.textContent = `${parsed.before}${(0).toFixed(parsed.decimals)}${parsed.after}`;
    }
    observer.observe(el);
  });
}

init();
