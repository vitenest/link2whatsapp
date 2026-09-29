'use server';

import { getAdminSession } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveSeoOverrideAction(slug: string, formData: FormData) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  const pageTitle = formData.get('pageTitle') as string || null;
  const metaTitle = formData.get('metaTitle') as string || null;
  const metaDescription = formData.get('metaDescription') as string || null;
  const h1 = formData.get('h1') as string || null;
  const introContent = formData.get('introContent') as string || null;
  const ogTitle = formData.get('ogTitle') as string || null;
  const ogDescription = formData.get('ogDescription') as string || null;
  const canonicalUrl = formData.get('canonicalUrl') as string || null;
  const noindex = formData.get('noindex') === 'on';
  const schemaSettings = formData.get('schemaSettings') as string || null;
  const faq = formData.get('faq') as string || null;

  await prisma.$transaction([
    prisma.pageSEO.upsert({
      where: { slug },
      update: {
        pageTitle, metaTitle, metaDescription, h1, introContent,
        ogTitle, ogDescription, canonicalUrl, noindex, schemaSettings, faq
      },
      create: {
        slug, pageTitle, metaTitle, metaDescription, h1, introContent,
        ogTitle, ogDescription, canonicalUrl, noindex, schemaSettings, faq
      }
    }),
    prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: 'UPDATE_SEO',
        targetId: slug,
        details: `Updated SEO / Content overrides for ${slug}`
      }
    })
  ]);

  // Next.js static and dynamic routing caching invalidation
  revalidatePath(slug, 'page');
  revalidatePath('/admin/seo');
  
  redirect('/admin/seo');
}

export async function deleteSeoOverrideAction(slug: string) {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.pageSEO.delete({
      where: { slug }
    }),
    prisma.adminLog.create({
      data: {
        adminUser: 'Admin',
        action: 'DELETE_SEO',
        targetId: slug,
        details: `Deleted SEO / Content overrides for ${slug}`
      }
    })
  ]);

  revalidatePath(slug, 'page');
  revalidatePath('/admin/seo');
  
  redirect('/admin/seo');
}
