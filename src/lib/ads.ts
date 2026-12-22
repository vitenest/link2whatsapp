import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { adConfig, type AdSlotName } from '@/config/ads';

export interface ResolvedAd {
  desktop: string;
  mobile: string;
}

/** Database slots tried, in order, when config/ads.ts has no code for a position. */
const DB_FALLBACKS: Record<AdSlotName, string[]> = {
  top: ['top'],
  left: ['left', 'side'],
  right: ['right', 'side'],
  result: ['result', 'section'],
  section: ['section'],
  bottom: ['bottom'],
  anchor: ['anchor'],
};

const getDbSlots = cache(async () => {
  if (!process.env.DATABASE_URL) return [];
  try {
    return await prisma.adSlot.findMany({ where: { enabled: true } });
  } catch {
    console.error('Ad slots could not be read from the database.');
    return [];
  }
});

export function isAdSlotName(value: string): value is AdSlotName {
  return Object.hasOwn(adConfig, value);
}

export async function resolveAd(slot: AdSlotName): Promise<ResolvedAd | null> {
  const config = adConfig[slot];
  if (!config.enabled) return null;

  const own = config.desktop.trim() || config.mobile.trim() ? config : null;
  if (own) return { desktop: own.desktop.trim(), mobile: own.mobile.trim() };

  if (slot === 'result') {
    const section = adConfig.section;
    if (section.enabled && (section.desktop.trim() || section.mobile.trim())) {
      return { desktop: section.desktop.trim(), mobile: section.mobile.trim() };
    }
  }

  const rows = await getDbSlots();
  for (const name of DB_FALLBACKS[slot]) {
    const row = rows.find((r) => r.slot === name);
    if (row?.desktopCode?.trim() || row?.mobileCode?.trim()) {
      return { desktop: row.desktopCode?.trim() ?? '', mobile: row.mobileCode?.trim() ?? '' };
    }
  }
  return null;
}
