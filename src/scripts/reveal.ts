/**
 * Scroll reveal, ported from the mockup: each [data-reveal] element is shown
 * when it enters the viewport; elements that enter together are staggered by
 * row, then left to right.
 *
 * It only runs when the inline script in BaseLayout added the `rv` class to
 * <html> (IntersectionObserver available and no reduced motion). Once it is
 * observing, [data-rv-ready] tells that script's safety timeout not to remove
 * `rv`.
 */
const root = document.documentElement;

if (root.classList.contains('rv')) {
  const observer = new IntersectionObserver(
    (entries) => {
      const ready = entries
        .filter((e) => e.isIntersecting || e.boundingClientRect.top < 0)
        .sort((a, b) => {
          const dy = a.boundingClientRect.top - b.boundingClientRect.top;
          return Math.abs(dy) > 8 ? dy : a.boundingClientRect.left - b.boundingClientRect.left;
        });
      ready.forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty('--rv-d', `${Math.min(i * 90, 540)}ms`);
        el.setAttribute('data-in', '');
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );

  document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => observer.observe(el));

  // Set last, so content is still revealed by the timeout if anything above throws.
  root.setAttribute('data-rv-ready', '');
}
