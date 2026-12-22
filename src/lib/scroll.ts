const HEADER_OFFSET = 88;

/**
 * Scrolls smoothly to an element over `duration` ms. Stops as soon as the
 * visitor scrolls themselves, and jumps straight there for people who asked
 * their device for reduced motion.
 */
export function slowScrollTo(el: HTMLElement, duration = 2800): void {
  const target = () =>
    Math.min(
      el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
      document.documentElement.scrollHeight - window.innerHeight
    );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, target());
    return;
  }

  const from = window.scrollY;
  const start = performance.now();
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  const stop = () => controller.abort();
  window.addEventListener('wheel', stop, options);
  window.addEventListener('touchstart', stop, options);
  window.addEventListener('keydown', stop, options);
  window.addEventListener('mousedown', stop, options);

  const step = (now: number) => {
    if (controller.signal.aborted) return;
    const t = Math.min((now - start) / duration, 1);
    const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    // Read the target every frame: an ad may still be settling above it.
    window.scrollTo({ top: from + (target() - from) * eased, behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step);
    else stop();
  };
  requestAnimationFrame(step);
}
