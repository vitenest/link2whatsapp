'use client';

import { useState } from 'react';
import { ExternalLink, Copy, QrCode, Edit2, Trash2, Check, X, BarChart2 } from 'lucide-react';
import Link from 'next/link';

export function LinksTable({ initialLinks }: { initialLinks: any[] }) {
  const [links, setLinks] = useState(initialLinks);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (shortId: string) => {
    const url = `${window.location.origin}/go/${shortId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(shortId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/links/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus })
      });
      if (res.ok) {
        setLinks(links.map(l => l.id === id ? { ...l, isActive: !currentStatus } : l));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this link? This action cannot be undone.')) return;
    try {
      const res = await fetch(`/api/links/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setLinks(links.filter(l => l.id !== id));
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
            <th className="px-6 py-4 font-semibold text-gray-500">Name / Campaign</th>
            <th className="px-6 py-4 font-semibold text-gray-500">Short URL</th>
            <th className="px-6 py-4 font-semibold text-gray-500">Destination</th>
            <th className="px-6 py-4 font-semibold text-gray-500 text-right">Clicks</th>
            <th className="px-6 py-4 font-semibold text-gray-500">Status</th>
            <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {links.length > 0 ? (
            links.map((link) => (
              <tr key={link.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{link.name || 'No Internal Name'}</div>
                  <div className="text-xs text-[#075E54] mt-0.5">{link.campaign?.name || 'No Campaign Selected'}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <a href={`/go/${link.shortId}`} target="_blank" className="font-medium text-[#25D366] hover:underline">
                      /go/{link.shortId}
                    </a>
                    <button onClick={() => handleCopy(link.shortId)} className="text-gray-400 hover:text-gray-900 transition-colors">
                      {copiedId === link.shortId ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-[150px] truncate text-gray-500" title={link.targetUrl}>
                    {link.targetUrl}
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-gray-900">
                  {(link.clicksCount ?? 0).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => handleToggleStatus(link.id, link.isActive)}
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                      link.isActive 
                        ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                        : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {link.isActive ? 'Active' : 'Disabled'}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3 text-gray-400">
                    <Link href={`/dashboard/links/${link.id}`} className="hover:text-[#25D366]" title="Analytics">
                      <BarChart2 size={18} />
                    </Link>
                    <button onClick={() => handleDelete(link.id)} className="hover:text-red-500 transition-colors" title="Delete">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                <div className="flex flex-col items-center gap-2">
                  <ExternalLink size={24} className="text-gray-300" />
                  <p>You haven't created any tracking links yet.</p>
                  <Link href="/whatsapp-link-generator" className="text-[#25D366] font-medium hover:underline mt-2">
                    Create your first link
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
