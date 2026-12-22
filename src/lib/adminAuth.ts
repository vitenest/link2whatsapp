import 'server-only';
import crypto from 'crypto';
import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'admin_session';
const HOURS = 12;

/** There are no built-in defaults: without these settings nobody can sign in. */
function settings() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_JWT_SECRET || process.env.NEXTAUTH_SECRET;
  if (!username || !password || password.length < 12 || !secret) return null;
  // The password is part of the key, so changing it signs every admin out.
  const key = crypto.createHash('sha256').update(`admin:${secret}:${password}`).digest();
  return { username, password, key };
}

export const isAdminConfigured = () => settings() !== null;

const digest = (value: string) => crypto.createHash('sha256').update(value).digest();
const same = (a: string, b: string) => crypto.timingSafeEqual(digest(a), digest(b));

export async function signInAdmin(username: string, password: string) {
  const config = settings();
  if (!config) return false;
  const userOk = same(username, config.username);
  const passwordOk = same(password, config.password);
  if (!userOk || !passwordOk) return false;

  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(`${HOURS}h`)
    .sign(config.key);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: HOURS * 60 * 60,
  });
  return true;
}

export async function signOutAdmin() {
  (await cookies()).set(COOKIE, '', { path: '/admin', maxAge: 0 });
}

export async function isAdmin() {
  const config = settings();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!config || !token) return false;
  try {
    const { payload } = await jwtVerify(token, config.key, { algorithms: ['HS256'] });
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

/** Call in every admin page and action: a layout alone does not protect them. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
