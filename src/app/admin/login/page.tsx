import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/LoginForm';
import { Logo } from '@/components/layout/Logo';
import { isAdmin, isAdminConfigured } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect('/admin');
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-6 text-2xl font-bold text-gray-900">Admin sign in</h1>
        {isAdminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-4 text-gray-700">
            Admin sign-in is off. Set ADMIN_USERNAME, ADMIN_PASSWORD (at least 12 characters) and NEXTAUTH_SECRET on the server, then restart it.
          </p>
        )}
      </div>
    </div>
  );
}
