import Link from 'next/link';
import { AdminNav } from '@/components/admin/AdminNav';
import { requireAdmin } from '@/lib/adminAuth';
import { databaseProblem } from '@/lib/databaseProblem';
import { logoutAction } from '../actions';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const problem = await databaseProblem();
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
      <div className="mx-auto max-w-6xl px-4 py-8">
        {problem ? (
          <div role="alert" className="card max-w-2xl p-6">
            <h1 className="text-xl font-bold text-gray-900">The database is not working</h1>
            <p className="mt-2 text-gray-700">{problem}</p>
            <p className="mt-2 text-gray-700">Until this is fixed, clients cannot sign in and tracked links do not open.</p>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
