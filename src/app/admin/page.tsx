import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { 
  Users, Link as LinkIcon, QrCode, MessageSquare, 
  Megaphone, MousePointerClick, Globe, Smartphone 
} from 'lucide-react';

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const [
    usersCount,
    linksCount,
    qrCount,
    widgetsCount,
    campaignsCount,
    clicksCount
  ] = await Promise.all([
    prisma.user.count(),
    prisma.link.count(),
    prisma.qRCode.count(),
    prisma.chatWidget.count(),
    prisma.campaign.count(),
    prisma.clickEvent.count()
  ]);
  
  const recentUsers = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: { id: true, name: true, email: true, createdAt: true }
  });

  return (
    <div className="space-y-6 animate-in fade-in pb-12">
      <div className="mb-8 border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">System Overview</h1>
        <p className="text-gray-500 mt-1">Global statistics and recent platform activity.</p>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard title="Users" value={usersCount} icon={Users} color="text-blue-500" bg="bg-blue-50" />
        <KpiCard title="Standard Links" value={linksCount} icon={LinkIcon} color="text-green-500" bg="bg-green-50" />
        <KpiCard title="QR Codes" value={qrCount} icon={QrCode} color="text-purple-500" bg="bg-purple-50" />
        <KpiCard title="Widgets" value={widgetsCount} icon={MessageSquare} color="text-orange-500" bg="bg-orange-50" />
        <KpiCard title="Campaigns" value={campaignsCount} icon={Megaphone} color="text-red-500" bg="bg-red-50" />
        <KpiCard title="Total Clicks" value={clicksCount} icon={MousePointerClick} color="text-indigo-500" bg="bg-indigo-50" />
      </div>


      {/* Recent Users Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-8">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Newest Registrations</h2>
        </div>
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="text-gray-500 bg-white">
            <tr>
              <th className="px-6 py-3 font-semibold border-b">Name</th>
              <th className="px-6 py-3 font-semibold border-b">Email</th>
              <th className="px-6 py-3 font-semibold border-b text-right">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {recentUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-900 font-medium">{user.name || 'Anonymous'}</td>
                <td className="px-6 py-3 text-gray-500">{user.email || 'N/A'}</td>
                <td className="px-6 py-3 text-gray-500 text-right">{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {recentUsers.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-gray-400">No users registered yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
      <div className={`${bg} ${color} p-3 rounded-xl mb-3`}>
        <Icon size={24} />
      </div>
      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{title}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value.toLocaleString()}</p>
    </div>
  );
}
