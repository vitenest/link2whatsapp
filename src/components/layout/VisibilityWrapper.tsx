'use client';

import { usePathname } from 'next/navigation';

export function VisibilityWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // The dashboard and admin panel have their own navigation
  if (/^\/(dashboard|admin)(\/|$)/.test(pathname ?? '')) {
    return null;
  }
  
  return <>{children}</>;
}
