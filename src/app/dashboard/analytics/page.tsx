import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { AnalyticsDashboard } from '@/components/dashboard/AnalyticsDashboard';

export default async function GlobalAnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect('/login');
  
  const userId = (session.user as any).id as string;

  // We fetch initial data, but filtering will be handled on the client or via query params.
  // We can just load the initial set of data (e.g. last 30 days) here.
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const links = await prisma.link.findMany({
    where: { userId },
    select: { id: true, name: true, shortId: true, campaignId: true }
  });

  const campaigns = await prisma.campaign.findMany({
    where: { userId },
    select: { id: true, name: true }
  });

  const linkIds = links.map(l => l.id);

  // Initial aggregate stats
  const totalClicks = await prisma.clickEvent.count({ where: { linkId: { in: linkIds } } });
  
  // Note: For unique visitors at scale, we use a distinct count on uniqueVisitorId
  const uniqueVisitorsAgg = await prisma.clickEvent.findMany({
    where: { linkId: { in: linkIds }, uniqueVisitorId: { not: null } },
    distinct: ['uniqueVisitorId'],
    select: { uniqueVisitorId: true }
  });
  const uniqueVisitors = uniqueVisitorsAgg.length;

  const qrScans = await prisma.clickEvent.count({ 
    where: { 
      linkId: { in: linkIds },
      sourceType: 'QR'
    } 
  });
  
  const widgetClicks = await prisma.clickEvent.count({ 
    where: { 
      linkId: { in: linkIds },
      sourceType: 'WIDGET'
    } 
  });

  return (
    <div className="space-y-6 animate-in fade-in pb-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500 mt-1">Deep dive into your traffic and performance data.</p>
      </div>

      <AnalyticsDashboard 
        initialStats={{ totalClicks, uniqueVisitors, qrScans, widgetClicks }}
        links={links}
        campaigns={campaigns}
      />
    </div>
  );
}
