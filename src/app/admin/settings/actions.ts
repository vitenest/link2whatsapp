'use server';

import { getAdminSession } from '@/lib/adminAuth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateSiteSettings(formData: FormData) {
  const session = await getAdminSession();
  if (!session) {
    return { error: 'Unauthorized' };
  }

  const headerCode = formData.get('headerCode') as string;
  const footerCode = formData.get('footerCode') as string;

  try {
    await prisma.siteSettings.upsert({
      where: { id: 'global' },
      update: {
        headerCode,
        footerCode,
      },
      create: {
        id: 'global',
        headerCode,
        footerCode,
      }
    });

    await prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: 'UPDATE_SETTINGS',
        details: 'Updated global site settings (header/footer code)',
      }
    });

    revalidatePath('/', 'layout'); // Revalidate all pages since layout changed
    return { success: true };
  } catch (error) {
    console.error('Failed to update settings:', error);
    return { error: 'Failed to update settings' };
  }
}
