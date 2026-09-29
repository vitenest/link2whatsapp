'use client';

import { useState } from 'react';
import { ExternalLink, Edit2, Trash2, Folder, BarChart2 } from 'lucide-react';
import Link from 'next/link';

export function CampaignsTable({ initialCampaigns }: { initialCampaigns: any[] }) {
  const [campaigns, setCampaigns] = useState(initialCampaigns);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this campaign? The associated links will not be deleted, but they will lose their campaign association.')) return;
    try {
      const res = await fetch(`/api/campaigns/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCampaigns(campaigns.filter(c => c.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4 font-semibold text-gray-500">Campaign</th>
            <th className="px-6 py-4 font-semibold text-gray-500">UTM Parameters</th>
            <th className="px-6 py-4 font-semibold text-gray-500 text-right">Links</th>
            <th className="px-6 py-4 font-semibold text-gray-500 text-right">Total Clicks</th>
            <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {campaigns.length > 0 ? (
            campaigns.map((campaign) => {
              const totalClicks = campaign.links?.reduce((sum: number, l: any) => sum + (l._count?.clicks || 0), 0) || 0;
              return (
                <tr key={campaign.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 flex items-center gap-2">
                      <Folder size={16} className="text-[#25D366]" />
                      {campaign.name}
                    </div>
                    {campaign.description && <div className="text-xs text-gray-500 mt-0.5">{campaign.description}</div>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-xs">
                      {campaign.utmSource && <div><span className="text-gray-400">src:</span> <span className="font-medium text-gray-700">{campaign.utmSource}</span></div>}
                      {campaign.utmMedium && <div><span className="text-gray-400">med:</span> <span className="font-medium text-gray-700">{campaign.utmMedium}</span></div>}
                      {campaign.utmCampaign && <div><span className="text-gray-400">cmp:</span> <span className="font-medium text-gray-700">{campaign.utmCampaign}</span></div>}
                      {!campaign.utmSource && !campaign.utmMedium && !campaign.utmCampaign && <span className="text-gray-400 italic">None</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">
                    {campaign._count?.links || 0}
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-900">
                    {totalClicks.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-gray-400">
                      <Link href={`/dashboard/analytics/campaigns/${campaign.id}`} className="hover:text-[#25D366]" title="Analytics">
                        <BarChart2 size={18} />
                      </Link>
                      <Link href={`/dashboard/campaigns/${campaign.id}/edit`} className="hover:text-blue-500" title="Edit">
                        <Edit2 size={18} />
                      </Link>
                      <button onClick={() => handleDelete(campaign.id)} className="hover:text-red-500 transition-colors" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                <div className="flex flex-col items-center gap-2">
                  <Folder size={24} className="text-gray-300" />
                  <p>No campaigns created yet.</p>
                  <Link href="/dashboard/campaigns/create" className="text-[#25D366] font-medium hover:underline mt-2">
                    Create your first campaign
                  </Link>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
