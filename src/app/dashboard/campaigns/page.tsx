import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { CampaignsTable } from '@/components/dashboard/CampaignsTable';

export default async function CampaignsDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect('/login');
  
  const userId = (session.user as any).id as string;

  const campaigns = await prisma.campaign.findMany({
    where: { userId },
    include: {
      links: {
        select: { id: true, name: true, shortId: true, clicksCount: true, isActive: true }
      },
      _count: {
        select: { links: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <p className="text-gray-500 mt-1">Group your links, track overall performance, and manage UTMs.</p>
        </div>
        <Link 
          href="/dashboard/campaigns/create" 
          className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#128C7E] transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>New Campaign</span>
        </Link>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <CampaignsTable initialCampaigns={campaigns} />
      </div>
    </div>
  );
}
