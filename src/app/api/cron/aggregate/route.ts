import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    // 1. Authenticate cron request (e.g., via a secret token in headers)
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Define timeframe: We aggregate clicks older than 24 hours to ensure they are settled
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 1);
    cutoffDate.setHours(0, 0, 0, 0); // start of yesterday

    // Fetch click events older than cutoff that haven't been deleted yet
    // Note: In a massive scale app, you'd process in chunks.
    const clicksToAggregate = await prisma.clickEvent.findMany({
      where: {
        timestamp: {
          lt: cutoffDate
        }
      }
    });

    if (clicksToAggregate.length === 0) {
      return NextResponse.json({ message: 'No events to aggregate.' });
    }

    // Process aggregations in memory
    const dailyMap: Record<string, { clicks: number, users: Set<string> }> = {};
    const countryMap: Record<string, number> = {};
    const deviceMap: Record<string, number> = {};
    const sourceMap: Record<string, number> = {};

    clicksToAggregate.forEach(click => {
      const dateStr = click.timestamp.toISOString().split('T')[0];
      const linkId = click.linkId;
      
      // Daily
      const dailyKey = `${linkId}_${dateStr}`;
      if (!dailyMap[dailyKey]) dailyMap[dailyKey] = { clicks: 0, users: new Set() };
      dailyMap[dailyKey].clicks++;
      if (click.uniqueVisitorId) dailyMap[dailyKey].users.add(click.uniqueVisitorId);

      // Country
      const country = click.country || 'Unknown';
      const countryKey = `${linkId}_${dateStr}_${country}`;
      countryMap[countryKey] = (countryMap[countryKey] || 0) + 1;

      // Device
      const device = click.device || 'Unknown';
      const deviceKey = `${linkId}_${dateStr}_${device}`;
      deviceMap[deviceKey] = (deviceMap[deviceKey] || 0) + 1;

      // Source
      const source = click.referrerDomain || 'Direct';
      const sourceKey = `${linkId}_${dateStr}_${source}`;
      sourceMap[sourceKey] = (sourceMap[sourceKey] || 0) + 1;
    });

    // Write to DB in a transaction
    await prisma.$transaction(async (tx) => {
      // Upsert Daily Analytics
      for (const [key, data] of Object.entries(dailyMap)) {
        const [linkId, dateStr] = key.split('_');
        const date = new Date(dateStr);
        await tx.dailyAnalytics.upsert({
          where: { linkId_date: { linkId, date } },
          update: { clicks: { increment: data.clicks }, uniqueUsers: { increment: data.users.size } },
          create: { linkId, date, clicks: data.clicks, uniqueUsers: data.users.size }
        });
      }

      // Upsert Country Analytics
      for (const [key, clicks] of Object.entries(countryMap)) {
        const [linkId, dateStr, country] = key.split('_');
        const date = new Date(dateStr);
        await tx.countryAnalytics.upsert({
          where: { linkId_country_date: { linkId, country, date } },
          update: { clicks: { increment: clicks } },
          create: { linkId, country, date, clicks }
        });
      }

      // Upsert Device Analytics
      for (const [key, clicks] of Object.entries(deviceMap)) {
        const [linkId, dateStr, device] = key.split('_');
        const date = new Date(dateStr);
        await tx.deviceAnalytics.upsert({
          where: { linkId_device_date: { linkId, device, date } },
          update: { clicks: { increment: clicks } },
          create: { linkId, device, date, clicks }
        });
      }

      // Upsert Source Analytics
      for (const [key, clicks] of Object.entries(sourceMap)) {
        const [linkId, dateStr, referrer] = key.split('_');
        const date = new Date(dateStr);
        await tx.sourceAnalytics.upsert({
          where: { linkId_referrer_date: { linkId, referrer, date } },
          update: { clicks: { increment: clicks } },
          create: { linkId, referrer, date, clicks }
        });
      }

      // Delete raw events to save database size
      const idsToDelete = clicksToAggregate.map(c => c.id);
      await tx.clickEvent.deleteMany({
        where: { id: { in: idsToDelete } }
      });
    });

    return NextResponse.json({ message: `Aggregated and deleted ${clicksToAggregate.length} events.` });
  } catch (error) {
    console.error('Aggregation Cron Error:', error);
    return NextResponse.json({ error: 'Failed to aggregate' }, { status: 500 });
  }
}
