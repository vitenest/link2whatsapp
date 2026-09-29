import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { MonitorPlay, Settings, CheckCircle2, XCircle } from 'lucide-react';

const AD_SLOTS = [
  'header', 'homepage-top', 'homepage-middle', 'homepage-bottom',
  'tool-top', 'tool-middle', 'tool-bottom', 'article-top',
  'article-middle', 'article-bottom', 'sidebar', 'mobile-top',
  'mobile-bottom', 'dashboard'
];

export default async function AdminAdsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  // Fetch all ads
  const ads = await prisma.adSlot.findMany();
  
  // Map them by slot
  const adsBySlot: Record<string, any> = {};
  for (const ad of ads) {
    adsBySlot[ad.slot] = ad;
  }

  return (
    <div className="space-y-6 animate-in fade-in pb-12 max-w-5xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <MonitorPlay size={32} className="text-indigo-600" />
            Ad Inventory
          </h1>
          <p className="text-gray-500 mt-1">Manage global advertisement placements and scripts.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-500">Slot Identifier</th>
              <th className="px-6 py-4 font-semibold text-gray-500">Name (Reference)</th>
              <th className="px-6 py-4 font-semibold text-gray-500 text-center">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-500 text-center">Configured</th>
              <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {AD_SLOTS.map((slot) => {
              const ad = adsBySlot[slot];
              const isConfigured = !!ad;
              const isEnabled = ad?.enabled || false;

              return (
                <tr key={slot} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-900 font-medium">{slot}</td>
                  <td className="px-6 py-4 text-gray-600">{ad?.name || <span className="text-gray-400 italic">Not set</span>}</td>
                  <td className="px-6 py-4 text-center">
                    {isEnabled ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700">
                        <CheckCircle2 size={14} /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                        <XCircle size={14} /> Disabled
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {isConfigured ? (
                      <span className="text-gray-900 font-semibold">Yes</span>
                    ) : (
                      <span className="text-gray-400">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/admin/ads/${slot}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                    >
                      <Settings size={16} /> Configure
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
