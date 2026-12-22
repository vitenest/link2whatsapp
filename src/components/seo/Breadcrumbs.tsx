import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schema';
import { JsonLd } from './JsonLd';

/** Visible breadcrumb trail plus its schema. The last crumb is the current page. */
export function Breadcrumbs({ crumbs }: { crumbs: { name: string; slug: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="hover:text-brand-deep hover:underline">Home</Link></li>
        {crumbs.map((crumb, i) => (
          <li key={crumb.slug} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="text-gray-900">{crumb.name}</span>
            ) : (
              <Link href={crumb.slug} className="hover:text-brand-deep hover:underline">{crumb.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
