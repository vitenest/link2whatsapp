import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const url = new URL(req.url);
    const dateRange = url.searchParams.get('dateRange') || '30d';
    const type = url.searchParams.get('type') || 'ALL';
    const campaignId = url.searchParams.get('campaign') || 'ALL';
    const source = url.searchParams.get('source') || 'ALL';

    // Build the date filter
    let startDate = new Date();
    if (dateRange === '7d') startDate.setDate(startDate.getDate() - 7);
    else if (dateRange === '30d') startDate.setDate(startDate.getDate() - 30);
    else if (dateRange === '90d') startDate.setDate(startDate.getDate() - 90);
    else startDate = new Date(0); // All time

    // 1. Find matching links for the user
    const linkWhere: any = { userId };
    if (campaignId !== 'ALL') linkWhere.campaignId = campaignId;

    const links = await prisma.link.findMany({
      where: linkWhere,
      select: { id: true }
    });

    const linkIds = links.map(l => l.id);

    // 2. Build clicks query
    const clickWhere: any = {
      linkId: { in: linkIds },
      timestamp: { gte: startDate }
    };
    if (source !== 'ALL') clickWhere.referrerDomain = source;

    // Execute queries
    const [clicks, uniqueVisitorsAgg] = await Promise.all([
      prisma.clickEvent.findMany({ where: clickWhere }),
      prisma.clickEvent.findMany({
        where: { ...clickWhere, uniqueVisitorId: { not: null } },
        distinct: ['uniqueVisitorId'],
        select: { uniqueVisitorId: true }
      })
    ]);

    // Compute Stats
    const totalClicks = clicks.length;
    const uniqueVisitors = uniqueVisitorsAgg.length;
    
    // For type-specific stats from sourceType on ClickEvent
    const qrScans = clicks.filter((c: any) => c.sourceType === 'QR').length;
    const widgetClicks = clicks.filter((c: any) => c.sourceType === 'WIDGET').length;

    // Compute Chart Data (Timeline)
    const timelineMap: Record<string, number> = {};
    clicks.forEach(c => {
      const date = c.timestamp.toISOString().split('T')[0];
      timelineMap[date] = (timelineMap[date] || 0) + 1;
    });
    
    // Sort timeline by date
    const timeline = Object.entries(timelineMap)
      .map(([date, count]) => ({ date, clicks: count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    // Aggregate generic fields
    const aggregateField = (field: keyof typeof clicks[0]) => {
      const map: Record<string, number> = {};
      clicks.forEach(c => {
        let val = c[field] as string;
        if (!val) val = 'Unknown';
        map[val] = (map[val] || 0) + 1;
      });
      return Object.entries(map)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10); // Top 10
    };

    const countries = aggregateField('country');
    const devices = aggregateField('device');
    const browsers = aggregateField('device'); // ClickEvent doesn't store browser separately right now
    
    // Sources (specifically referrerDomain)
    const sourcesMap: Record<string, number> = {};
    clicks.forEach(c => {
      let val = c.referrerDomain;
      if (!val) val = 'Direct';
      sourcesMap[val] = (sourcesMap[val] || 0) + 1;
    });
    const sources = Object.entries(sourcesMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);

    return NextResponse.json({
      stats: { totalClicks, uniqueVisitors, qrScans, widgetClicks },
      charts: { timeline, countries, devices, browsers, sources }
    }, { status: 200 });
  } catch (error) {
    console.error('Analytics Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
