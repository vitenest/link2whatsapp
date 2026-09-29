'use server';

import { signAdminToken, setAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';

export async function adminLoginAction(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  const validUser = process.env.ADMIN_USERNAME || 'admin';
  const validPass = process.env.ADMIN_PASSWORD || 'admin123';

  if (username === validUser && password === validPass) {
    const token = await signAdminToken();
    await setAdminSession(token);
    redirect('/admin');
  } else {
    return { error: 'Invalid credentials' };
  }
}

export async function adminLogoutAction() {
  const { destroyAdminSession } = await import('@/lib/adminAuth');
  await destroyAdminSession();
  redirect('/admin/login');
}
