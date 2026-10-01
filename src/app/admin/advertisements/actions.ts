'use server';

import { getAdminSession } from '@/lib/adminAuth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function saveAdSlot(slot: string, desktopCode: string) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  await prisma.adSlot.upsert({
    where: { slot },
    update: { desktopCode, enabled: !!desktopCode },
    create: { slot, name: slot, desktopCode, enabled: !!desktopCode },
  });

  revalidatePath('/');
  revalidatePath('/admin/advertisements');
  return { success: true };
}
