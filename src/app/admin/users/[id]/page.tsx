import { getAdminSession } from '@/lib/adminAuth';
import { redirect, notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { 
  ArrowLeft, User as UserIcon, LinkIcon, QrCode, 
  MessageSquare, MousePointerClick, Calendar, ShieldAlert 
} from 'lucide-react';
import { UserActions } from '@/components/admin/UserActions';

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      links: {
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
      campaigns: true,
      qrCodes: true,
      chatWidgets: true,
    }
  });

  if (!user) notFound();

  // Calculate aggregates using dedicated relation counts
  const totalLinks = user.links.length;
  const totalQR = user.qrCodes.length;
  const totalWidgets = user.chatWidgets.length;
  const totalClicks = user.links.reduce((acc: number, link: any) => acc + link.clicksCount, 0);

  const lastLinkCreated = user.links[0]?.createdAt;

  return (
    <div className="space-y-6 animate-in fade-in pb-12 max-w-5xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/admin/users" className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-900 transition-colors shadow-sm">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">User Details</h1>
          <p className="text-gray-500 text-sm mt-0.5">ID: <span className="font-mono">{user.id}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gray-100 p-4 rounded-full text-gray-400">
              <UserIcon size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{user.name || 'Anonymous User'}</h2>
              <p className="text-gray-500 text-sm">{user.email || 'No email provided'}</p>
            </div>
          </div>
          
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={18} className="text-gray-400" />
              <span className="text-gray-600">Joined <span className="font-medium text-gray-900">{new Date(user.createdAt).toLocaleDateString()}</span></span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MousePointerClick size={18} className="text-gray-400" />
              <span className="text-gray-600">Last Link Built <span className="font-medium text-gray-900">{lastLinkCreated ? new Date(lastLinkCreated).toLocaleDateString() : 'Never'}</span></span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <ShieldAlert size={18} className={user.isActive ? 'text-green-500' : 'text-red-500'} />
              <span className="text-gray-600">Status <span className={`font-medium ${user.isActive ? 'text-green-600' : 'text-red-600'}`}>{user.isActive ? 'Active' : 'Disabled'}</span></span>
            </div>
          </div>

          {/* Admin Controls */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <UserActions userId={user.id} isActive={user.isActive} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 mb-2">
              <LinkIcon size={18} /> <h3 className="font-semibold text-sm uppercase tracking-wide">Standard Links</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalLinks.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 mb-2">
              <MousePointerClick size={18} className="text-blue-500" /> <h3 className="font-semibold text-sm uppercase tracking-wide">Total Clicks</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalClicks.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 mb-2">
              <QrCode size={18} className="text-purple-500" /> <h3 className="font-semibold text-sm uppercase tracking-wide">QR Codes</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalQR.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 mb-2">
              <MessageSquare size={18} className="text-orange-500" /> <h3 className="font-semibold text-sm uppercase tracking-wide">Chat Widgets</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalWidgets.toLocaleString()}</p>
          </div>
        </div>

      </div>

      {/* User's Links Preview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-8">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Recent Links</h2>
        </div>
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="text-gray-500 bg-white">
            <tr>
              <th className="px-6 py-3 font-semibold border-b">Short ID</th>
              <th className="px-6 py-3 font-semibold border-b">Target</th>
              <th className="px-6 py-3 font-semibold border-b text-right">Clicks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {user.links.slice(0, 10).map((link) => (
              <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-500 font-mono text-xs">{link.shortId}</td>
                <td className="px-6 py-3 text-gray-500 max-w-[200px] truncate" title={link.targetUrl}>{link.targetUrl}</td>
                <td className="px-6 py-3 text-gray-900 font-medium text-right">{link.clicksCount.toLocaleString()}</td>
              </tr>
            ))}
            {user.links.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-400">User has not created any links.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
