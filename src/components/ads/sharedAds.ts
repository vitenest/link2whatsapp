import { AD_PLACES, VITENEST_SCRIPT, VITENEST_SITE_KEY } from '@/config/ads';

interface Slot {
  key: string;
  place: string | null;
  placement: string;
  device: string;
  ads: unknown[];
}

/**
 * Standard places that ViteNest puts in a poor spot here: "top" goes right under
 * the menu instead of below the title, and "after-content" is cut off in guides.
 * Our own places show their ads instead.
 */
const REPLACED = new Set<string | null>(['top', 'after-content']);

const DEVICES = ['desktop', 'tablet', 'mobile'];

/**
 * Lets our own places show the ads of ViteNest's standard places, so that every
 * place earns without setting up each one there. A place that has an ad of its
 * own in ViteNest keeps it. Views and clicks count for the standard place.
 */
export function shareAds(slots: Slot[]): Slot[] {
  const own = new Set<string | null>(Object.keys(AD_PLACES));
  const withAds = (place: string, device: string) =>
    slots.find((s) => (s.place ?? s.key) === place && (s.device === device || s.device === 'all') && s.ads.length > 0);

  const shared = Object.entries(AD_PLACES).flatMap(([name, { shares }]) =>
    DEVICES.flatMap((device) => {
      const slot = withAds(name, device) ?? withAds(shares, device);
      return slot ? [{ ...slot, place: name, placement: 'manual', device }] : [];
    })
  );
  return [...slots.filter((s) => !own.has(s.place ?? s.key) && !REPLACED.has(s.place)), ...shared];
}

let installed = false;

/** ViteNest's script has no setting for this, so its list of ads is changed on the way in. */
export function installSharedAds() {
  if (installed) return;
  installed = true;
  const url = `${new URL(VITENEST_SCRIPT).origin}/embed/${VITENEST_SITE_KEY}`;
  const original = window.fetch;
  window.fetch = async (input, init) => {
    const res = await original.call(window, input, init);
    // "Find ad places" uses a longer address and must see the real list.
    if (input !== url || !res.ok) return res;
    const data = await res.json();
    return Response.json(Array.isArray(data.slots) ? { ...data, slots: shareAds(data.slots) } : data);
  };
}
