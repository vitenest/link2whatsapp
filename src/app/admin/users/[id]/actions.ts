'use server';

import { getAdminSession } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function toggleUserStatusAction(userId: string, currentStatus: boolean) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  const newStatus = !currentStatus;
  
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { isActive: newStatus }
    }),
    prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: newStatus ? 'ENABLE_USER' : 'DISABLE_USER',
        targetId: userId,
        details: `User status changed to ${newStatus ? 'ACTIVE' : 'DISABLED'}`
      }
    })
  ]);

  revalidatePath(`/admin/users/${userId}`);
  revalidatePath('/admin/users');
}

export async function deleteUserAction(userId: string) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.user.delete({
      where: { id: userId }
    }),
    prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: 'DELETE_USER',
        targetId: userId,
        details: `User permanently deleted`
      }
    })
  ]);

  revalidatePath('/admin/users');
  redirect('/admin/users');
}
