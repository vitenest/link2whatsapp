import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { SearchIcon, Settings, Plus, LayoutTemplate } from 'lucide-react';

// Common pages that exist as code-driven routes in our app
const CORE_PAGES = [
  { slug: '/', name: 'Homepage' },
  { slug: '/whatsapp-link-generator', name: 'Link Generator Tool' },
  { slug: '/whatsapp-floating-button', name: 'Floating Button Tool' },
  { slug: '/whatsapp-html-generator', name: 'HTML Generator Tool' },
  { slug: '/whatsapp-cta-generator', name: 'CTA Generator Tool' },
  { slug: '/whatsapp-message-generator', name: 'Message Templates Tool' },
];

export default async function AdminSeoPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const overrides = await prisma.pageSEO.findMany();
  const overridesMap = new Map(overrides.map((o) => [o.slug, o]));

  return (
    <div className="space-y-6 animate-in fade-in pb-12 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
          <SearchIcon size={32} className="text-blue-600" />
          SEO & Content Overrides
        </h1>
        <p className="text-gray-500 mt-1">Manage meta tags, H1s, FAQs, and schema data for core pages.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-blue-800 text-sm mb-6">
        <LayoutTemplate size={20} className="shrink-0 text-blue-600 mt-0.5" />
        <div>
          <p className="font-bold text-blue-900 mb-1">Architecture Note</p>
          <p className="text-blue-700">
            Link2WhatsApp is heavily code-driven for speed. Pages exist on the filesystem natively. 
            This section allows you to <strong>override</strong> the hardcoded SEO parameters and content blocks without needing to deploy new code. 
            If a slug has no override configured here, it gracefully falls back to its original code defaults.
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 mt-8">
        <h2 className="text-xl font-bold text-gray-900">Core Tools & Pages</h2>
        <Link 
          href={`/admin/seo/edit?slug=/custom-path`}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-black transition-colors shadow-sm"
        >
          <Plus size={16} /> Add Custom Route Override
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-500">Page Route (Slug)</th>
              <th className="px-6 py-4 font-semibold text-gray-500">Name / Purpose</th>
              <th className="px-6 py-4 font-semibold text-gray-500 text-center">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {CORE_PAGES.map((page) => {
              const hasOverride = overridesMap.has(page.slug);
              const isNoIndex = hasOverride && overridesMap.get(page.slug)?.noindex;

              return (
                <tr key={page.slug} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-900 font-medium">{page.slug}</td>
                  <td className="px-6 py-4 text-gray-600">{page.name}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      {hasOverride ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">Overridden</span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">Default Code</span>
                      )}
                      {isNoIndex && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">NoIndex</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/admin/seo/edit?slug=${encodeURIComponent(page.slug)}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                    >
                      <Settings size={16} /> Configure
                    </Link>
                  </td>
                </tr>
              );
            })}
            
            {/* Show custom routes not in the core list */}
            {overrides.filter(o => !CORE_PAGES.find(cp => cp.slug === o.slug)).map((customPage) => (
              <tr key={customPage.slug} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-mono text-gray-900 font-medium">{customPage.slug}</td>
                <td className="px-6 py-4 text-gray-400 italic">Custom Route / Dynamic</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">Overridden</span>
                    {customPage.noindex && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">NoIndex</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link 
                    href={`/admin/seo/edit?slug=${encodeURIComponent(customPage.slug)}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                  >
                    <Settings size={16} /> Configure
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
