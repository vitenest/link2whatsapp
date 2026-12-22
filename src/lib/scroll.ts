const HEADER_OFFSET = 88;
const PIXELS_PER_SECOND = 190;
const MIN_MS = 3500;
const MAX_MS = 9000;

/** Aborts as soon as the visitor scrolls, taps or types, so the page never fights them. */
export function untilVisitorActs(): AbortController {
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  for (const event of ['wheel', 'touchstart', 'keydown', 'mousedown']) {
    window.addEventListener(event, () => controller.abort(), options);
  }
  return controller;
}

/**
 * Scrolls to an element at a calm, even pace, so that what lies in between can
 * be seen. Jumps straight there for people who asked their device for reduced motion.
 */
export function slowScrollTo(el: HTMLElement, visitor: AbortController = untilVisitorActs()): void {
  const target = () =>
    Math.min(
      el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
      document.documentElement.scrollHeight - window.innerHeight
    );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, target());
    visitor.abort();
    return;
  }

  const from = window.scrollY;
  const duration = Math.min(MAX_MS, Math.max(MIN_MS, (Math.abs(target() - from) / PIXELS_PER_SECOND) * 1000));
  const start = performance.now();

  const step = (now: number) => {
    if (visitor.signal.aborted) return;
    const t = Math.min(Math.max(now - start, 0) / duration, 1);
    // Sine easing stays close to one steady speed, without a rush in the middle.
    const eased = (1 - Math.cos(Math.PI * t)) / 2;
    // Read the target every frame: an ad may still be settling above it.
    window.scrollTo({ top: from + (target() - from) * eased, behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step);
    else visitor.abort();
  };
  requestAnimationFrame(step);
}
