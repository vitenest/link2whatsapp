import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LinksTable } from '@/components/dashboard/LinksTable';

export default async function LinksDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');
  
  const userId = (session.user as any).id;

  const links = await prisma.link.findMany({
    where: { userId },
    select: {
      id: true,
      shortId: true,
      name: true,
      targetUrl: true,
      isActive: true,
      clicksCount: true,
      campaign: { select: { name: true } },
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Links</h1>
          <p className="text-gray-500 mt-1">Manage, track, and edit your WhatsApp short links.</p>
        </div>
        <Link 
          href="/whatsapp-link-generator" 
          className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#128C7E] transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Create Link</span>
        </Link>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <LinksTable initialLinks={links} />
      </div>
    </div>
  );
}
