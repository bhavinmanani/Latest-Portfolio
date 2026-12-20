/*
  Scroll reveals: elements with [data-reveal] fade up as they enter the screen.
  IntersectionObserver tells us when an element becomes visible, without
  checking positions on every scroll event. Skipped for reduced-motion users.
*/
export function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!elements.length || reduceMotion || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // reveal once only
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

  elements.forEach((element) => {
    // cards in the same row appear one after another (80 ms apart, at most 4 steps)
    const siblings = [...element.parentElement.children].filter((el) => el.hasAttribute('data-reveal'));
    const step = Math.min(siblings.indexOf(element), 4);
    element.style.setProperty('--reveal-delay', `${step * 80}ms`);
    observer.observe(element);
  });
}
