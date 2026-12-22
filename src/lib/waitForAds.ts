const SLOT = '[data-vitenest-slot]';

/** Something visible that has finished loading: a picture, video or ad frame. */
function hasContent(slot: Element): boolean {
  for (const media of slot.querySelectorAll<HTMLElement>('img, video, iframe')) {
    if (media.offsetHeight < 20) continue;
    if (media instanceof HTMLImageElement && !media.complete) continue;
    if (media instanceof HTMLVideoElement && media.readyState < 2) continue;
    if (media instanceof HTMLIFrameElement) {
      try {
        const doc = media.contentDocument;
        // ViteNest writes ad code into a frame of its own, so look for the ad inside it.
        if (doc?.body && (doc.readyState !== 'complete' || !doc.body.querySelector('img, video, iframe, a, canvas, svg'))) continue;
      } catch {
        // A frame of the ad network itself: it has a size, so the ad is there.
      }
    }
    return true;
  }
  return false;
}

/**
 * Resolves once the ads inside `area` have loaded. Places without an ad and
 * blocked ads do not hold visitors up: `grace` is how long ViteNest gets to
 * start filling a place, `max` is the longest anyone ever waits.
 */
export function waitForAds(area: HTMLElement, signal: AbortSignal, grace = 1200, max = 5000): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    const check = () => {
      const waited = performance.now() - start;
      const filled = [...area.querySelectorAll(SLOT)].filter((slot) => slot.childElementCount > 0);
      const ready = waited >= grace && filled.every(hasContent);
      if (ready || waited >= max || signal.aborted) resolve();
      else setTimeout(check, 100);
    };
    check();
  });
}
