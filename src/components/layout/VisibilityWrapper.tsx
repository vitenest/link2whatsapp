'use client';

import { usePathname } from 'next/navigation';

export function VisibilityWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Do not render children (Header/Footer) on admin or dashboard routes
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/dashboard')) {
    return null;
  }
  
  return <>{children}</>;
}
