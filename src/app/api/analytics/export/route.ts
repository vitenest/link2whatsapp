import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return new NextResponse('Unauthorized', { status: 401 });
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
    else startDate = new Date(0);

    const linkWhere: any = { userId };
    if (campaignId !== 'ALL') linkWhere.campaignId = campaignId;

    const links = await prisma.link.findMany({
      where: linkWhere,
      select: { id: true, name: true, shortId: true }
    });
    
    if (links.length === 0) {
      return new NextResponse('No data found for this filter', { status: 404 });
    }

    const linkIds = links.map(l => l.id);
    const linkMap = new Map(links.map(l => [l.id, l]));

    const clickWhere: any = {
      linkId: { in: linkIds },
      timestamp: { gte: startDate }
    };
    if (source !== 'ALL') clickWhere.referrerDomain = source;

    // Stream the CSV response
    const encoder = new TextEncoder();
    
    const stream = new ReadableStream({
      async start(controller) {
        // CSV Header
        controller.enqueue(encoder.encode('Timestamp,Link Name,Short ID,Type,Country,Device,Referrer Domain\n'));
        
        // Use cursor-based pagination to stream large datasets without blowing up memory
        let lastId: string | undefined;
        const BATCH_SIZE = 500;

        while (true) {
          const queryOptions: Parameters<typeof prisma.clickEvent.findMany>[0] = {
            where: clickWhere,
            take: BATCH_SIZE,
            orderBy: { id: 'asc' }
          };
          if (lastId) {
            queryOptions.cursor = { id: lastId };
            queryOptions.skip = 1;
          }

          const clicks = await prisma.clickEvent.findMany(queryOptions);

          if (clicks.length === 0) break;

          let chunk = '';
          for (const c of clicks) {
            const l = linkMap.get(c.linkId);
            const line = [
              c.timestamp.toISOString(),
              `"${l?.name || 'Unnamed'}"`,
              l?.shortId || '',
              c.sourceType || '',
              `"${c.country || ''}"`,
              `"${c.device || ''}"`,
              `"${c.referrerDomain || ''}"`
            ].join(',');
            chunk += line + '\n';
          }
          
          controller.enqueue(encoder.encode(chunk));
          lastId = clicks[clicks.length - 1].id;
          
          if (clicks.length < BATCH_SIZE) break;
        }

        controller.close();
      }
    });

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="analytics-export-${new Date().toISOString().split('T')[0]}.csv"`,
        'Cache-Control': 'no-cache'
      }
    });
  } catch (error) {
    console.error('Export Error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
