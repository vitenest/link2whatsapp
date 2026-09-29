import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// This endpoint should be protected, e.g. using a CRON_SECRET environment variable
// In Vercel, this is typically set and checked in a middleware or within the route itself.
export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    
    // Using a secret to protect the cron endpoint
    const CRON_SECRET = process.env.CRON_SECRET;
    
    if (CRON_SECRET && authHeader !== `Bearer ${CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Delete raw click events older than 90 days
    // We already have aggregate tables (DailyAnalytics, CountryAnalytics, etc.) so we don't lose the totals.
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 90);

    const deleted = await prisma.clickEvent.deleteMany({
      where: {
        timestamp: {
          lt: cutoffDate
        }
      }
    });

    return NextResponse.json({ 
      success: true, 
      message: `Deleted ${deleted.count} click events older than 90 days.` 
    }, { status: 200 });
  } catch (error) {
    console.error('Cron Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
