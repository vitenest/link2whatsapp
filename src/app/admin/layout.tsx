import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, Users, Link as LinkIcon, QrCode, MessageSquare, 
  Megaphone, BarChart2, MonitorPlay, FileText, Search, 
  Server, FileCode, Settings, LogOut
} from 'lucide-react';
import { adminLogoutAction } from './actions';

export default async function AdminLayout({ children, params }: { children: React.ReactNode, params: any }) {
  // We cannot easily check route here directly without passing headers or using middleware.
  // Next.js layouts don't have direct access to pathname in App Router.
  // We'll enforce auth in page components instead for simplicity, but we can do a basic check here for everything EXCEPT login.
  
  // Wait, layout is applied to /admin/login too. 
  // Let's create a separate layout for authenticated admin pages in a route group (e.g., /admin/(auth)/layout.tsx)
  // or we can conditionally render the sidebar. We'll conditionally render.
  
  const session = await getAdminSession();
  
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {session ? (
        <>
          {/* Admin Sidebar */}
          <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col h-full overflow-hidden shadow-xl shrink-0">
            <div className="p-5 bg-black/20 border-b border-gray-800">
              <h1 className="text-white font-extrabold text-xl tracking-tight flex items-center gap-2">
                <span className="bg-white text-gray-900 px-1.5 py-0.5 rounded text-sm">L2WA</span>
                Admin Panel
              </h1>
            </div>
            
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
              <NavItem href="/admin" icon={LayoutDashboard} label="Dashboard" />
              <NavItem href="/admin/users" icon={Users} label="Users" />
              <NavItem href="/admin/links" icon={LinkIcon} label="Links" />
              <NavItem href="/admin/qr-codes" icon={QrCode} label="QR Codes" />
              <NavItem href="/admin/widgets" icon={MessageSquare} label="Widgets" />
              <NavItem href="/admin/campaigns" icon={Megaphone} label="Campaigns" />
              <NavItem href="/admin/analytics" icon={BarChart2} label="Analytics" />
              
              <div className="pt-4 pb-1">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Monetization</p>
              </div>
              <NavItem href="/admin/advertisements" icon={MonitorPlay} label="Advertisements" />
              
              <div className="pt-4 pb-1">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Site Config</p>
              </div>
              <NavItem href="/admin/content" icon={FileText} label="Content" />
              <NavItem href="/admin/seo" icon={Search} label="SEO" />
              <NavItem href="/admin/system" icon={Server} label="System" />
              <NavItem href="/admin/logs" icon={FileCode} label="Logs" />
              <NavItem href="/admin/settings" icon={Settings} label="Settings" />
            </nav>
            
            <div className="p-4 bg-gray-950 border-t border-gray-800">
              <form action={adminLogoutAction}>
                <button type="submit" className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                  <LogOut size={16} />
                  Sign Out
                </button>
              </form>
            </div>
          </aside>
          
          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-8">
              {children}
            </div>
          </main>
        </>
      ) : (
        // Unauthenticated, just render children (like the login page)
        <main className="flex-1 h-full w-full">
          {children}
        </main>
      )}
    </div>
  );
}

function NavItem({ href, icon: Icon, label }: { href: string, icon: any, label: string }) {
  // Simple Nav Item without active state detection since we can't use usePathname in Server Component
  // In a real app we might use a Client Component for the nav list to get active states
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 hover:text-white transition-colors"
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}
