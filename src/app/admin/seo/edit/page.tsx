import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, Save, Search, Settings2, Trash2 } from 'lucide-react';
import { saveSeoOverrideAction, deleteSeoOverrideAction } from './actions';
import { DeleteSeoButton } from './DeleteSeoButton';

export default async function AdminSeoEditPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const { slug } = await searchParams;
  if (!slug) {
    redirect('/admin/seo');
  }

  const meta = await prisma.pageSEO.findUnique({
    where: { slug }
  });

  const saveAction = saveSeoOverrideAction.bind(null, slug);

  return (
    <div className="space-y-6 animate-in fade-in pb-12 max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link href="/admin/seo" className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-900 transition-colors shadow-sm">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Configure Overrides</h1>
            <p className="text-gray-500 text-sm mt-0.5">Route: <span className="font-mono font-medium text-gray-700">{slug}</span></p>
          </div>
        </div>
        {meta && (
          <DeleteSeoButton slug={slug} />
        )}
      </div>

      <form action={saveAction} className="space-y-6">
        
        {/* Core SEO Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <Search size={18} className="text-blue-600" />
            <h2 className="font-bold text-gray-900">Search Engine Overrides</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                <input 
                  type="text" 
                  name="metaTitle" 
                  defaultValue={meta?.metaTitle || ''}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Overrides <title> tag"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Canonical URL</label>
                <input 
                  type="url" 
                  name="canonicalUrl" 
                  defaultValue={meta?.canonicalUrl || ''}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
              <textarea 
                name="metaDescription" 
                defaultValue={meta?.metaDescription || ''}
                rows={3}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ideal length is 150-160 characters..."
              ></textarea>
            </div>

            <div className="flex items-center p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <input 
                type="checkbox" 
                name="noindex" 
                id="noindex"
                defaultChecked={meta?.noindex} 
                className="w-5 h-5 text-red-600 bg-white border-gray-300 rounded focus:ring-red-600"
              />
              <label htmlFor="noindex" className="ml-3 block font-medium text-gray-900 cursor-pointer">
                NoIndex (Hide this route from search engines)
              </label>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <Settings2 size={18} className="text-emerald-600" />
            <h2 className="font-bold text-gray-900">On-Page Content Overrides</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">H1 Heading</label>
                <input 
                  type="text" 
                  name="h1" 
                  defaultValue={meta?.h1 || ''}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Primary on-page heading"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Visual Page Title</label>
                <input 
                  type="text" 
                  name="pageTitle" 
                  defaultValue={meta?.pageTitle || ''}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Title displayed in headers/breadcrumbs"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Intro Content (HTML allowed)</label>
              <textarea 
                name="introContent" 
                defaultValue={meta?.introContent || ''}
                rows={4}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-emerald-500 focus:border-emerald-500 font-mono text-sm"
                placeholder="<p>Welcome to our powerful generator...</p>"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Schema JSON-LD Data (Raw JSON)</label>
              <textarea 
                name="schemaSettings" 
                defaultValue={meta?.schemaSettings || ''}
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 text-gray-100 border border-gray-800 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-mono text-xs"
                placeholder='{ "@context": "https://schema.org", "@type": "SoftwareApplication" ... }'
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">FAQ Data (Raw JSON Array)</label>
              <textarea 
                name="faq" 
                defaultValue={meta?.faq || ''}
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 text-gray-100 border border-gray-800 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-mono text-xs"
                placeholder='[ { "question": "Is it free?", "answer": "Yes!" } ]'
              ></textarea>
            </div>
          </div>
        </div>
        
        {/* OpenGraph Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <h2 className="font-bold text-gray-900">Social Overrides (OpenGraph)</h2>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OG Title</label>
              <input 
                type="text" 
                name="ogTitle" 
                defaultValue={meta?.ogTitle || ''}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OG Description</label>
              <textarea 
                name="ogDescription" 
                defaultValue={meta?.ogDescription || ''}
                rows={3}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            className="flex items-center gap-2 px-8 py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-black transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          >
            <Save size={20} />
            Save Overrides
          </button>
        </div>
      </form>
    </div>
  );
}
