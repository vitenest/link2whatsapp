'use server';

import { randomBytes } from 'crypto';
import bcrypt from 'bcrypt';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin, signInAdmin, signOutAdmin } from '@/lib/adminAuth';
import { GTM_ID, setGtmId } from '@/lib/gtm';
import { prisma } from '@/lib/prisma';
import { SEO_PAGES } from '@/lib/seoPages';

// Counted for all visitors together, because an IP address header can be faked.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
let failures: number[] = [];

export async function loginAction(_previous: string | null, form: FormData): Promise<string | null> {
  failures = failures.filter((time) => time > Date.now() - WINDOW_MS);
  if (failures.length >= MAX_FAILURES) return 'Too many wrong passwords. Try again in 15 minutes.';

  // Counted before checking, so parallel attempts can't slip past the limit.
  const attempt = Date.now();
  failures.push(attempt);
  if (!(await signInAdmin(String(form.get('username') ?? ''), String(form.get('password') ?? '')))) {
    return 'Wrong username or password.';
  }
  failures = failures.filter((time) => time !== attempt);
  redirect('/admin');
}

export async function logoutAction() {
  await signOutAdmin();
  redirect('/admin/login');
}

function log(action: string, targetId: string, details: string) {
  return prisma.adminLog.create({
    data: { adminUser: process.env.ADMIN_USERNAME ?? 'admin', action, targetId, details },
  });
}

export async function setClientActive(id: string, isActive: boolean) {
  await requireAdmin();
  const user = await prisma.user.update({ where: { id }, data: { isActive } });
  await log(isActive ? 'UNBLOCK_CLIENT' : 'BLOCK_CLIENT', id, `${isActive ? 'Unblocked' : 'Blocked'} client ${user.email ?? id}`);
  revalidatePath('/admin', 'layout');
}

/** Returns the new password so the admin can pass it on. Only its hash is saved. */
export async function resetClientPassword(id: string): Promise<string> {
  await requireAdmin();
  const password = randomBytes(12).toString('base64url');
  const user = await prisma.user.update({ where: { id }, data: { password: await bcrypt.hash(password, 12) } });
  await log('RESET_PASSWORD', id, `Created a new password for client ${user.email ?? id}`);
  return password;
}

export async function saveGtm(_previous: string | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  const text = String(form.get('gtm') ?? '').trim();
  // People often paste the whole snippet, so take the ID out of it.
  const id = text.toUpperCase().match(/GTM-[A-Z0-9]+/)?.[0] ?? null;
  if (text && (!id || !GTM_ID.test(id))) return 'That is not a container ID. It looks like GTM-XXXXXXX.';
  await setGtmId(id);
  await log('EDIT_GTM', 'gtm', id ? `Set Google Tag Manager to ${id}` : 'Turned Google Tag Manager off');
  revalidatePath('/', 'layout');
  return id ? `Saved. ${id} now loads on public pages.` : 'Saved. Tag Manager is off.';
}

export async function setLinkActive(id: string, isActive: boolean) {
  await requireAdmin();
  const link = await prisma.link.update({ where: { id }, data: { isActive } });
  await log(isActive ? 'ENABLE_LINK' : 'DISABLE_LINK', id, `Turned ${isActive ? 'on' : 'off'} link /go/${link.shortId}`);
  revalidatePath('/admin', 'layout');
}

export async function saveSeo(_previous: string | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  const slug = String(form.get('slug') ?? '');
  const page = SEO_PAGES.find((p) => p.slug === slug);
  if (!page) return 'Unknown page.';

  // An empty field brings back the text written in the code.
  const metaTitle = String(form.get('title') ?? '').trim().slice(0, 200) || null;
  const metaDescription = String(form.get('description') ?? '').trim().slice(0, 500) || null;
  await prisma.pageSEO.upsert({
    where: { slug },
    update: { metaTitle, metaDescription },
    create: { slug, metaTitle, metaDescription },
  });
  await log('EDIT_SEO', slug || '/', `Changed the Google title or description of ${page.name}`);
  revalidatePath(slug || '/');
  revalidatePath('/admin', 'layout');
  return 'Saved.';
}
