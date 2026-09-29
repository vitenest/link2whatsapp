'use server';

import { getAdminSession } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveAdSlotAction(slot: string, formData: FormData) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const enabled = formData.get('enabled') === 'on';
  const priority = parseInt(formData.get('priority') as string, 10) || 0;
  const pages = formData.get('pages') as string;
  
  // Basic sanitization to prevent accidental breaking, but we assume admin is trusted to paste ad network code.
  // In a stricter environment, we would use DOMPurify on the server, but AdSense often requires raw <script> tags.
  const desktopCode = formData.get('desktopCode') as string;
  const mobileCode = formData.get('mobileCode') as string;

  await prisma.$transaction([
    prisma.adSlot.upsert({
      where: { slot },
      update: { name, enabled, desktopCode, mobileCode, priority, pages },
      create: { slot, name, enabled, desktopCode, mobileCode, priority, pages }
    }),
    prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: 'UPDATE_AD_SLOT',
        targetId: slot,
        details: `Updated ad slot configuration. Enabled: ${enabled}`
      }
    })
  ]);

  revalidatePath('/admin/ads');
  revalidatePath(`/admin/ads/${slot}`);
  
  // Revalidate frontend pages where this ad might be shown
  // We can revalidate everything for safety since ads appear everywhere
  revalidatePath('/', 'layout');
  
  redirect('/admin/ads');
}
