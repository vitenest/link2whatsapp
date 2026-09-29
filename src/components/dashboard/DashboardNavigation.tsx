'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Link as LinkIcon, 
  QrCode, 
  MessageSquare, 
  Megaphone,
  BarChart2,
  Activity,
  Settings,
  LogOut
} from 'lucide-react';
import { signOut } from 'next-auth/react';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Links', href: '/dashboard/links', icon: LinkIcon },
  { name: 'Campaigns', href: '/dashboard/campaigns', icon: Megaphone },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 pb-2">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-[#25D366] text-white p-1.5 rounded-lg">
             <MessageSquare size={20} />
          </div>
          <span className="text-xl font-extrabold text-gray-900 tracking-tight">Link2WA</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname?.startsWith(item.href) && item.href !== '/dashboard');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-[#E8F8F0] text-[#075E54]' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-[#25D366]' : 'text-gray-400'} />
              {item.name}
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}

export function DashboardMobileNav() {
  const pathname = usePathname();
  
  // Mobile nav shows fewer items to not crowd the bottom bar
  const mobileItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Links', href: '/dashboard/links', icon: LinkIcon },
    { name: 'Campaigns', href: '/dashboard/campaigns', icon: Megaphone },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
  ];
  
  return (
    <div className="flex items-center justify-around bg-white border-t border-gray-200 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      {mobileItems.map((item) => {
        const isActive = pathname === item.href || (pathname?.startsWith(item.href) && item.href !== '/dashboard');
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center p-2 rounded-lg min-w-[64px] ${
              isActive ? 'text-[#25D366]' : 'text-gray-500'
            }`}
          >
            <item.icon size={20} className={isActive ? 'mb-1' : 'mb-1 opacity-80'} />
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
