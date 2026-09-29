import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { OverviewCharts } from '@/components/dashboard/OverviewCharts';
import { ExternalLink, Link2, QrCode, MessageSquare, ArrowRight, MousePointerClick, Users } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function DashboardOverviewPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect('/login');
  
  const userId = (session.user as any).id as string;

  // 1. Fetch Links and aggregates
  const links = await prisma.link.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  });

  const totalLinks = links.length;
  const qrCodes = links.filter((l: any) => l.type === 'QR' || (l as any).qrCodes?.length > 0).length; // Depending on schema relation
  const widgets = links.filter((l: any) => l.type === 'WIDGET' || (l as any).chatWidgets?.length > 0).length;
  const linkIds = links.map(l => l.id);

  // Total clicks from the link record cache
  const totalClicks = links.reduce((sum: number, l: any) => sum + l.clicksCount, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 2. Fetch Aggregated Data (Historical)
  const [dailyStats, countryStats, deviceStats, sourceStats, rawClicksToday] = await Promise.all([
    prisma.dailyAnalytics.findMany({ where: { linkId: { in: linkIds } } }),
    prisma.countryAnalytics.findMany({ where: { linkId: { in: linkIds } } }),
    prisma.deviceAnalytics.findMany({ where: { linkId: { in: linkIds } } }),
    prisma.sourceAnalytics.findMany({ where: { linkId: { in: linkIds } } }),
    // Fetch only today's live raw clicks for real-time dashboard updates
    prisma.clickEvent.findMany({ 
      where: { linkId: { in: linkIds }, timestamp: { gte: today } },
      select: { uniqueVisitorId: true, country: true, device: true, referrerDomain: true, timestamp: true }
    })
  ]);

  const clicksToday = rawClicksToday.length;

  // Calculate Unique Visitors (Historical aggregated + today's raw Set)
  const historicalUnique = dailyStats.reduce((sum, d) => sum + d.uniqueUsers, 0);
  const todayUniqueIds = new Set(rawClicksToday.map(c => c.uniqueVisitorId).filter(Boolean));
  const uniqueVisitors = historicalUnique + todayUniqueIds.size;

  // 3. Aggregate Data for UI (Combine Historical + Today)
  const countriesCount: Record<string, number> = {};
  const devicesCount: Record<string, number> = {};
  const sourcesCount: Record<string, number> = {};

  // Add Historical
  countryStats.forEach(c => { countriesCount[c.country] = (countriesCount[c.country] || 0) + c.clicks; });
  deviceStats.forEach(d => { devicesCount[d.device] = (devicesCount[d.device] || 0) + d.clicks; });
  sourceStats.forEach(s => { sourcesCount[s.referrer] = (sourcesCount[s.referrer] || 0) + s.clicks; });

  // Add Today
  rawClicksToday.forEach((click) => {
    const c = click.country || 'Unknown';
    countriesCount[c] = (countriesCount[c] || 0) + 1;
    
    const d = click.device || 'Unknown';
    devicesCount[d] = (devicesCount[d] || 0) + 1;
    
    const ref = click.referrerDomain || 'Direct / QR';
    sourcesCount[ref] = (sourcesCount[ref] || 0) + 1;
  });

  const topCountries = Object.entries(countriesCount).sort((a,b) => b[1] - a[1]).slice(0, 5);
  const topDevices = Object.entries(devicesCount).sort((a,b) => b[1] - a[1]).slice(0, 3);
  const topSources = Object.entries(sourcesCount).sort((a,b) => b[1] - a[1]).slice(0, 5);

  // Time Series Data for Chart (last 7 days)
  const chartDataMap: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    chartDataMap[d.toISOString().split('T')[0]] = 0;
  }
  
  // Historical chart data
  dailyStats.forEach(d => {
    const dateStr = d.date.toISOString().split('T')[0];
    if (chartDataMap[dateStr] !== undefined) {
      chartDataMap[dateStr] += d.clicks;
    }
  });

  // Today chart data
  rawClicksToday.forEach(c => {
    const dateStr = c.timestamp.toISOString().split('T')[0];
    if (chartDataMap[dateStr] !== undefined) {
      chartDataMap[dateStr]++;
    }
  });
  
  const chartData = Object.entries(chartDataMap).map(([date, clicks]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    clicks
  }));

  const recentLinks = links.slice(0, 5);

  return (
    <div className="space-y-6 animate-in fade-in pb-8">
      
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <MousePointerClick size={16} />
            <h3 className="text-xs font-semibold uppercase tracking-wider">Total Clicks</h3>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{totalClicks.toLocaleString()}</p>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Users size={16} />
            <h3 className="text-xs font-semibold uppercase tracking-wider">Unique Visitors</h3>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{uniqueVisitors.toLocaleString()}</p>
        </div>
        
        <div className="bg-[#E8F8F0] p-5 rounded-2xl border border-[#25D366]/30 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[#075E54] mb-2">
            <MousePointerClick size={16} />
            <h3 className="text-xs font-semibold uppercase tracking-wider">Clicks Today</h3>
          </div>
          <p className="text-3xl font-extrabold text-[#075E54]">{clicksToday.toLocaleString()}</p>
        </div>
        
        <div className="bg-gray-900 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Link2 size={16} />
            <h3 className="text-xs font-semibold uppercase tracking-wider">Active Links</h3>
          </div>
          <p className="text-3xl font-extrabold text-white">{totalLinks.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Clicks over time</h3>
          </div>
          <OverviewCharts data={chartData} />
        </div>

        {/* Top Sources */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Traffic Sources</h3>
          {topSources.length > 0 ? (
            <div className="space-y-4 flex-1">
              {topSources.map(([source, count], idx) => {
                const percentage = Math.round((count / Math.max(totalClicks, 1)) * 100);
                return (
                  <div key={source}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-gray-700">{source}</span>
                      <span className="text-gray-500 text-xs font-medium">{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                      <div className={`h-1.5 rounded-full ${idx === 0 ? 'bg-[#25D366]' : idx === 1 ? 'bg-[#128C7E]' : 'bg-gray-300'}`} style={{ width: `${percentage}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
             <div className="flex-1 flex items-center justify-center text-sm text-gray-400">No data available</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Resource Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <h3 className="text-lg font-bold text-gray-900 mb-4">Resources</h3>
           <div className="space-y-3">
             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Link2 size={16} /></div>
                 <span className="font-medium text-gray-700 text-sm">Links</span>
               </div>
               <span className="font-bold text-gray-900">{totalLinks}</span>
             </div>
             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><QrCode size={16} /></div>
                 <span className="font-medium text-gray-700 text-sm">QR Codes</span>
               </div>
               <span className="font-bold text-gray-900">{qrCodes}</span>
             </div>
             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><MessageSquare size={16} /></div>
                 <span className="font-medium text-gray-700 text-sm">Widgets</span>
               </div>
               <span className="font-bold text-gray-900">{widgets}</span>
             </div>
           </div>
        </div>

        {/* Devices */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Devices</h3>
          {topDevices.length > 0 ? (
            <div className="flex items-end justify-around h-32 pb-2">
              {['desktop', 'mobile', 'tablet'].map(type => {
                const count = devicesCount[type] || 0;
                const percentage = Math.round((count / Math.max(totalClicks, 1)) * 100);
                const height = percentage === 0 ? 5 : Math.max(20, percentage);
                
                return (
                  <div key={type} className="flex flex-col items-center gap-2 group cursor-default">
                    <div className="text-xs font-bold text-gray-400 group-hover:text-gray-700 transition-colors">{percentage}%</div>
                    <div className="w-12 bg-[#25D366] rounded-t-lg transition-all opacity-80 group-hover:opacity-100" style={{ height: `${height}%` }}></div>
                    <div className="text-xs font-medium text-gray-500 capitalize">{type}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-400 h-full">No data available</div>
          )}
        </div>

        {/* Top Countries */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm lg:col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Countries</h3>
          {topCountries.length > 0 ? (
            <div className="space-y-1">
              {topCountries.map(([country, count]) => (
                <div key={country} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
                  <span className="font-medium text-gray-700 text-sm">{country}</span>
                  <span className="font-bold text-gray-900 text-sm">{count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-400 h-32">No data available</div>
          )}
        </div>
      </div>
      
      {/* Recent Links */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Recent Links</h3>
          <Link href="/dashboard/links" className="text-sm font-medium text-[#075E54] hover:underline flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500">
                <th className="pb-3 font-semibold px-2">Type</th>
                <th className="pb-3 font-semibold px-2">Short Link</th>
                <th className="pb-3 font-semibold px-2">Campaign</th>
                <th className="pb-3 font-semibold px-2 text-right">Clicks</th>
                <th className="pb-3 font-semibold px-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentLinks.length > 0 ? (
                recentLinks.map((link: any) => (
                  <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold ${
                        link.type === 'QR' ? 'bg-purple-100 text-purple-700' :
                        link.type === 'WIDGET' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {link.type}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <a href={`/go/${link.shortId}`} target="_blank" className="font-medium text-gray-900 hover:text-[#25D366]">
                        l2wa.com/go/{link.shortId}
                      </a>
                    </td>
                    <td className="py-3 px-2 text-gray-500">
                      {link.campaign || <span className="text-gray-300 italic">None</span>}
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-gray-900">
                      {link.clicksCount.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right">
                      <Link href={`/dashboard/links/${link.id}`} className="text-gray-400 hover:text-gray-900">
                        <ExternalLink size={16} className="inline" />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">
                    No links created yet. <Link href="/" className="text-[#25D366] hover:underline">Create one now.</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mt-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentLinks.length > 0 ? (
            recentLinks.slice(0, 4).map((link: any, idx: number) => {
              const date = new Date(link.createdAt);
              const isToday = date.toDateString() === new Date().toDateString();
              const timeString = isToday ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : date.toLocaleDateString();
              
              let actionIcon = <Link2 size={16} />;
              let actionColor = 'bg-blue-100 text-blue-600';
              let actionText = 'Created a new WhatsApp link';
              
              if (link.type === 'QR') {
                actionIcon = <QrCode size={16} />;
                actionColor = 'bg-purple-100 text-purple-600';
                actionText = 'Generated a new QR Code';
              } else if (link.type === 'WIDGET') {
                actionIcon = <MessageSquare size={16} />;
                actionColor = 'bg-orange-100 text-orange-600';
                actionText = 'Created a Chat Widget';
              }
              
              return (
                <div key={`activity-${link.id}`} className="flex items-start gap-3">
                  <div className={`p-2 rounded-full mt-0.5 ${actionColor}`}>
                    {actionIcon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{actionText}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Target: {link.targetUrl.substring(0, 40)}{link.targetUrl.length > 40 ? '...' : ''}
                      {link.campaign && <span className="ml-2 text-[#075E54] font-medium">Campaign: {link.campaign}</span>}
                    </p>
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {timeString}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center text-sm text-gray-400 py-4">No recent activity</div>
          )}
        </div>
      </div>

    </div>
  );
}
