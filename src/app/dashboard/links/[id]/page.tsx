import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import { OverviewCharts } from '@/components/dashboard/OverviewCharts';

export default async function LinkDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect('/login');
  
  const userId = (session.user as any).id as string;
  
  // 1. Fetch real link
  const link = await prisma.link.findUnique({
    where: { id, userId }
  });
  if (!link) notFound();

  // 2. Fetch Aggregated Data for this specific link (Historical)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [dailyStats, countryStats, deviceStats, sourceStats, rawClicksToday] = await Promise.all([
    prisma.dailyAnalytics.findMany({ where: { linkId: id } }),
    prisma.countryAnalytics.findMany({ where: { linkId: id } }),
    prisma.deviceAnalytics.findMany({ where: { linkId: id } }),
    prisma.sourceAnalytics.findMany({ where: { linkId: id } }),
    // Fetch only today's live raw clicks for real-time updates
    prisma.clickEvent.findMany({ 
      where: { linkId: id, timestamp: { gte: today } },
      select: { uniqueVisitorId: true, country: true, device: true, referrerDomain: true, timestamp: true }
    })
  ]);

  const clicks = link.clicksCount;
  
  const historicalUnique = dailyStats.reduce((sum, d) => sum + d.uniqueUsers, 0);
  const todayUniqueIds = new Set(rawClicksToday.map(c => c.uniqueVisitorId).filter(Boolean));
  const uniqueClicks = historicalUnique + todayUniqueIds.size;

  // Aggregate Data for UI
  const sourcesCount: Record<string, number> = {};
  sourceStats.forEach(s => { sourcesCount[s.referrer] = (sourcesCount[s.referrer] || 0) + s.clicks; });
  rawClicksToday.forEach((click) => {
    const ref = click.referrerDomain || 'Direct / QR';
    sourcesCount[ref] = (sourcesCount[ref] || 0) + 1;
  });

  const topSources = Object.entries(sourcesCount).sort((a,b) => b[1] - a[1]);
  const topSource = topSources.length > 0 ? topSources[0][0] : 'None';

  // Time Series Data for Chart (last 7 days)
  const chartDataMap: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    chartDataMap[d.toISOString().split('T')[0]] = 0;
  }
  
  dailyStats.forEach(d => {
    const dateStr = d.date.toISOString().split('T')[0];
    if (chartDataMap[dateStr] !== undefined) {
      chartDataMap[dateStr] += d.clicks;
    }
  });

  rawClicksToday.forEach(c => {
    const dateStr = c.timestamp.toISOString().split('T')[0];
    if (chartDataMap[dateStr] !== undefined) {
      chartDataMap[dateStr]++;
    }
  });
  
  const chartData = Object.entries(chartDataMap).map(([date, c]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    clicks: c
  }));

  return (
    <div className="space-y-8 animate-in fade-in pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/dashboard/links" className="text-gray-500 hover:text-gray-900 text-sm flex items-center gap-1">
              &larr; Back to Links
            </Link>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Link: {link.name || link.shortId}</h1>
          <p className="text-sm text-gray-500 mt-1 truncate max-w-xl">
            Target: {link.targetUrl}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-[#DCF8C6] shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Your Tracking Link</h3>
          <div className="text-xl font-bold text-[#075E54]">l2wa.com/go/{link.shortId}</div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xs font-medium text-gray-500 uppercase">Total Clicks</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{clicks.toLocaleString()}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xs font-medium text-gray-500 uppercase">Unique Clicks</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{uniqueClicks.toLocaleString()}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xs font-medium text-gray-500 uppercase">Top Source</h3>
          <p className="text-xl font-bold text-gray-900 mt-1 truncate">{topSource}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xs font-medium text-gray-500 uppercase">Status</h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="flex w-3 h-3 rounded-full bg-green-500"></span>
            <span className="text-sm font-bold text-gray-900">Active</span>
          </div>
        </div>
      </div>

      {/* Actual Chart */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Clicks over time</h3>
        <OverviewCharts data={chartData} />
      </div>
    </div>
  );
}
