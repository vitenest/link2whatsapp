import { Metadata } from 'next';
import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { DashboardSidebar, DashboardMobileNav } from '@/components/dashboard/DashboardNavigation';

export const metadata: Metadata = {
  title: 'Dashboard | Link2WhatsApp Analytics',
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/login?callbackUrl=/dashboard');
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 flex-col bg-white border-r border-gray-200 h-full z-10 shadow-sm">
        <DashboardSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm z-10 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <h1 className="text-xl font-bold text-gray-900 md:hidden">Dashboard</h1>
              <div className="flex-1 hidden md:block" />
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700 hidden sm:inline-block">{session.user?.name || session.user?.email}</span>
                <div className="h-8 w-8 rounded-full bg-[#25D366] flex items-center justify-center text-white font-bold uppercase shadow-sm">
                  {session.user?.name?.[0] || session.user?.email?.[0] || 'U'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main scrollable content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 z-20">
        <DashboardMobileNav />
      </div>
    </div>
  );
}
