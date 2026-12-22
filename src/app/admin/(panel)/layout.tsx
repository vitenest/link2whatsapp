import Link from 'next/link';
import { AdminNav } from '@/components/admin/AdminNav';
import { requireAdmin } from '@/lib/adminAuth';
import { logoutAction } from '../actions';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-screen bg-canvas">
      <header className="bg-brand-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <span className="font-bold">Link2WhatsApp admin</span>
          <AdminNav />
          <div className="ml-auto flex items-center gap-4 text-sm">
            <Link href="/" className="hover:underline">View website</Link>
            <form action={logoutAction}><button className="hover:underline">Sign out</button></form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}
