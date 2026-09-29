import { getAdminSession } from '@/lib/adminAuth';
import { redirect, notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, Save, ShieldAlert } from 'lucide-react';
import { saveAdSlotAction } from './actions';

const VALID_SLOTS = [
  'header', 'homepage-top', 'homepage-middle', 'homepage-bottom',
  'tool-top', 'tool-middle', 'tool-bottom', 'article-top',
  'article-middle', 'article-bottom', 'sidebar', 'mobile-top',
  'mobile-bottom', 'dashboard'
];

export default async function AdminAdSlotPage({ params }: { params: Promise<{ slot: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const { slot } = await params;
  if (!VALID_SLOTS.includes(slot)) notFound();

  const ad = await prisma.adSlot.findUnique({
    where: { slot }
  });

  // Bind the slot to the action
  const saveAction = saveAdSlotAction.bind(null, slot);

  return (
    <div className="space-y-6 animate-in fade-in pb-12 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/admin/ads" className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-900 transition-colors shadow-sm">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Configure Ad Slot</h1>
          <p className="text-gray-500 text-sm mt-0.5">Slot ID: <span className="font-mono font-medium text-gray-700">{slot}</span></p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-amber-800 text-sm mb-6">
        <ShieldAlert size={20} className="shrink-0 text-amber-600" />
        <div>
          <p className="font-bold text-amber-900 mb-1">Advertising Policy Guidelines</p>
          <ul className="list-disc pl-4 space-y-0.5 text-amber-700">
            <li>Never cover core content, functional buttons, or navigation elements.</li>
            <li>Do not mimic system dialogues, UI elements, or fake download buttons.</li>
            <li>Ensure scripts load asynchronously and do not cause disruptive Cumulative Layout Shift (CLS).</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <form action={saveAction} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reference Name</label>
              <input 
                type="text" 
                name="name" 
                defaultValue={ad?.name || slot.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} 
                required
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-[#25D366] focus:border-[#25D366] transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority (Display order)</label>
              <input 
                type="number" 
                name="priority" 
                defaultValue={ad?.priority || 0} 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-[#25D366] focus:border-[#25D366] transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center p-4 bg-gray-50 border border-gray-200 rounded-xl">
            <input 
              type="checkbox" 
              name="enabled" 
              id="enabled"
              defaultChecked={ad?.enabled} 
              className="w-5 h-5 text-[#25D366] bg-white border-gray-300 rounded focus:ring-[#25D366]"
            />
            <label htmlFor="enabled" className="ml-3 block font-medium text-gray-900 cursor-pointer">
              Enable this advertisement slot
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Page Targeting (Optional)</label>
            <p className="text-xs text-gray-500 mb-2">Leave blank to show on all pages matching this slot's template, or enter comma-separated paths (e.g., <code className="bg-gray-100 px-1 rounded">/tools/button,/tools/html</code>)</p>
            <input 
              type="text" 
              name="pages" 
              defaultValue={ad?.pages || ''} 
              placeholder="/tools/button, /tools/floating"
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-[#25D366] focus:border-[#25D366] transition-colors font-mono text-sm"
            />
          </div>

          <div className="pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-900 mb-1">Desktop Ad Code (HTML / Script)</label>
            <p className="text-xs text-gray-500 mb-3">Code to inject when viewed on large screens. Ad networks like AdSense or Carbon Ads.</p>
            <textarea 
              name="desktopCode" 
              defaultValue={ad?.desktopCode || ''} 
              rows={6}
              className="w-full px-4 py-3 bg-gray-900 text-gray-100 font-mono text-sm rounded-xl focus:ring-[#25D366] focus:border-[#25D366]"
              placeholder="<!-- Paste desktop network code here -->"
            ></textarea>
          </div>

          <div className="pt-2">
            <label className="block text-sm font-medium text-gray-900 mb-1">Mobile Ad Code (HTML / Script)</label>
            <p className="text-xs text-gray-500 mb-3">Leave blank to fallback to Desktop Code on mobile devices.</p>
            <textarea 
              name="mobileCode" 
              defaultValue={ad?.mobileCode || ''} 
              rows={6}
              className="w-full px-4 py-3 bg-gray-900 text-gray-100 font-mono text-sm rounded-xl focus:ring-[#25D366] focus:border-[#25D366]"
              placeholder="<!-- Paste mobile network code here -->"
            ></textarea>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end">
            <button 
              type="submit" 
              className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-black transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
              <Save size={18} />
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
