'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  ['/admin', 'Overview'],
  ['/admin/clients', 'Clients'],
  ['/admin/links', 'Links'],
  ['/admin/ads', 'Ads'],
  ['/admin/seo', 'SEO'],
  ['/admin/tags', 'Tag Manager'],
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto">
      {ITEMS.map(([href, name]) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-brand-mist hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-brand-deep"
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
