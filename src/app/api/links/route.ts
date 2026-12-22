import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

// In-memory rate limiting map (For production with multiple instances, use Redis)
// Maps IP to { count, timestamp }
const rateLimitMap = new Map<string, { count: number, timestamp: number }>();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 50;

// Marks clicks that arrive through a QR code or widget, so analytics can count them.
const SOURCE_QUERY: Record<string, string> = { QR: '?s=qr', WIDGET: '?s=widget' };

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }
  if (now - record.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  record.count++;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    // 2. Authentication
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const { targetUrl, type = 'LINK', campaign, name, reuse } = body;

    if (!targetUrl || typeof targetUrl !== 'string') {
      return NextResponse.json({ error: 'Invalid targetUrl' }, { status: 400 });
    }

    // 3. Security: Input Validation (Prevent XSS, Arbitrary Redirects, Protocol Abuse)
    const lowerUrl = targetUrl.toLowerCase();
    
    // Explicitly deny dangerous protocols
    if (lowerUrl.includes('javascript:') || lowerUrl.includes('data:') || lowerUrl.includes('file:') || lowerUrl.includes('vbscript:')) {
      return NextResponse.json({ error: 'Malicious payload detected.' }, { status: 400 });
    }

    // Enforce WhatsApp ONLY destinations to prevent the service from becoming a generic open redirector
    let parsedUrl;
    try {
      parsedUrl = new URL(targetUrl);
    } catch {
      return NextResponse.json({ error: 'Malformed URL' }, { status: 400 });
    }

    const allowedHosts = ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'];
    if (!allowedHosts.includes(parsedUrl.hostname)) {
      return NextResponse.json({ error: 'Only official WhatsApp destinations are permitted.' }, { status: 403 });
    }

    // 4. Create Link
    // Forms send either the id of an existing campaign or a new campaign name.
    let campaignId: string | null = null;
    const campaignRef = typeof campaign === 'string' ? campaign.trim() : '';
    if (campaignRef) {
      const existing = await prisma.campaign.findFirst({
        where: { userId, OR: [{ id: campaignRef }, { name: campaignRef }] },
      });
      campaignId = (existing ?? (await prisma.campaign.create({ data: { name: campaignRef, userId } }))).id;
    }

    // Tools that save as you type ask for the same link again on every visit.
    const saved = reuse === true
      ? await prisma.link.findFirst({ where: { userId, targetUrl, campaignId, name: null, isActive: true } })
      : null;

    const shortId = saved?.shortId ?? crypto.randomBytes(3).toString('hex');
    const link = saved ?? await prisma.link.create({
      data: {
        shortId,
        targetUrl,
        campaignId,
        name: name || null,
        userId,
      },
    });

    const protocol = req.headers.get('x-forwarded-proto') || 'http';
    const host = req.headers.get('host') || 'localhost:3000';
    const shortUrl = `${protocol}://${host}/go/${shortId}${SOURCE_QUERY[type] ?? ''}`;

    return NextResponse.json({ link, shortUrl }, { status: 201 });
  } catch (error) {
    console.error('Error creating link:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
