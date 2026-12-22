import { prisma } from '@/lib/prisma';

// A row of its own in the site settings table, so the database needs no change.
const ROW = 'gtm';

export const GTM_ID = /^GTM-[A-Z0-9]{4,12}$/;

export async function getGtmId(): Promise<string | null> {
  const row = await prisma.siteSettings.findUnique({ where: { id: ROW } });
  return row?.headerCode && GTM_ID.test(row.headerCode) ? row.headerCode : null;
}

export async function setGtmId(id: string | null) {
  await prisma.siteSettings.upsert({ where: { id: ROW }, update: { headerCode: id }, create: { id: ROW, headerCode: id } });
}
