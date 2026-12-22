'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';

export function LoginForm() {
  const [error, action, pending] = useActionState(loginAction, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <label className="block text-sm font-medium text-gray-800">
        Username
        <input name="username" autoComplete="username" required className="field mt-1" />
      </label>
      <label className="block text-sm font-medium text-gray-800">
        Password
        <input name="password" type="password" autoComplete="current-password" required className="field mt-1" />
      </label>
      <button disabled={pending} className="btn-primary w-full disabled:opacity-60">{pending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}
