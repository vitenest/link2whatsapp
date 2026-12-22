import { CONTACT_URL } from '@/lib/site';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UAParser } from 'ua-parser-js';
import crypto from 'crypto';

// Basic in-memory rate limiting for the redirect endpoint (Prevents tracking spam)
const redirectRateLimitMap = new Map<string, { count: number, timestamp: number }>();
const REDIRECT_RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REDIRECTS_PER_WINDOW = 30; // Max 30 clicks from same IP per minute

function isRedirectRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = redirectRateLimitMap.get(ip);
  if (!record) {
    redirectRateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }
  if (now - record.timestamp > REDIRECT_RATE_LIMIT_WINDOW) {
    redirectRateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }
  if (record.count >= MAX_REDIRECTS_PER_WINDOW) {
    return true;
  }
  record.count++;
  return false;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ shortId: string }> }
) {
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
  
  // 1. Rate Limit Check
  if (isRedirectRateLimited(ip)) {
    return new NextResponse('Too Many Requests', { status: 429 });
  }

  const { shortId } = await params;
  let link;
  
  // 2. Validate Link (Must succeed, otherwise we don't know where to route)
  try {
    link = await prisma.link.findUnique({
      where: { shortId },
      include: { user: { select: { isActive: true } } }
    });
  } catch (error) {
    console.error('Database connection failed during lookup:', error);
    return new NextResponse('Service temporarily unavailable. Please try again later.', { status: 503 });
  }

  // Handle Deleted / Not Found
  if (!link) {
    return new NextResponse(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Link Not Found | Link2WhatsApp</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: system-ui, -apple-system, sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: #f9fafb; margin: 0; padding: 20px;">
          <div style="background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); text-align: center; max-width: 400px; width: 100%;">
            <div style="background: #F3F4F6; color: #4B5563; padding: 12px; border-radius: 50%; width: 48px; height: 48px; margin: 0 auto 20px auto; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h1 style="color: #111827; margin-top: 0; margin-bottom: 12px; font-size: 24px;">Link Not Found</h1>
            <p style="color: #4b5563; margin-bottom: 24px; line-height: 1.5;">This short link does not exist or has been deleted by the owner.</p>
            <a href="/" style="display: inline-block; background-color: #25D366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600;">Create your own link</a>
          </div>
        </body>
      </html>
    `, { headers: { 'Content-Type': 'text/html' }, status: 404 });
  }

  // Handle Disabled Link
  if (!link.isActive || !link.user.isActive) {
    return new NextResponse(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Link Disabled | Link2WhatsApp</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: system-ui, -apple-system, sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: #f9fafb; margin: 0; padding: 20px;">
          <div style="background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); text-align: center; max-width: 400px; width: 100%;">
            <div style="background: #FEF2F2; color: #991B1B; padding: 12px; border-radius: 50%; width: 48px; height: 48px; margin: 0 auto 20px auto; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <h1 style="color: #111827; margin-top: 0; margin-bottom: 12px; font-size: 24px;">Link Disabled</h1>
            <p style="color: #4b5563; margin-bottom: 24px; line-height: 1.5;">This WhatsApp link has been turned off.</p>
            <div style="border-top: 1px solid #E5E7EB; padding-top: 20px; margin-bottom: 20px;">
              <p style="color: #6B7280; font-size: 14px; margin-bottom: 12px;">If you believe this link is being used for spam, phishing, or abuse, please report it and mention the link ID: ${shortId}</p>
              <a href="${CONTACT_URL}" style="display: inline-block; background-color: #EF4444; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px;">Report Abuse</a>
            </div>
            <a href="/" style="color: #128C7E; text-decoration: none; font-weight: 600; font-size: 14px;">Create a safe link on Link2WhatsApp</a>
          </div>
        </body>
      </html>
    `, { headers: { 'Content-Type': 'text/html' }, status: 403 });
  }

  // 3. Open Redirect Protection
  let parsedTarget;
  try {
    parsedTarget = new URL(link.targetUrl);
  } catch {
    return NextResponse.redirect(new URL('/', request.url));
  }
  const allowedHosts = ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'];
  if (!allowedHosts.includes(parsedTarget.hostname)) {
    return new NextResponse('Malicious redirect blocked.', { status: 403 });
  }

  // 4. Try to Record Analytics (Non-blocking failure)
  try {
    const userAgentStr = request.headers.get('user-agent') || '';
    const parser = new UAParser(userAgentStr);
    const parsedUA = parser.getResult();
    
    let referrerDomain = 'Direct';
    const rawReferrer = request.headers.get('referer') || request.headers.get('referrer');
    if (rawReferrer) {
      try {
        referrerDomain = new URL(rawReferrer).hostname;
      } catch {
        referrerDomain = 'Direct';
      }
    }
    
    const dateString = new Date().toISOString().split('T')[0];
    const uniqueVisitorHash = crypto.createHash('sha256').update(`${ip}-${userAgentStr}-${dateString}`).digest('hex');
    const country = request.headers.get('cf-ipcountry') || request.headers.get('x-vercel-ip-country') || null;
    const source = request.nextUrl.searchParams.get('s');
    const sourceType = source === 'qr' ? 'QR' : source === 'widget' ? 'WIDGET' : 'LINK';

    // We await to ensure serverless functions don't die before saving, but we wrap in a try-catch.
    await prisma.$transaction([
      prisma.clickEvent.create({
        data: {
          linkId: link.id,
          campaignId: link.campaignId || null,
          country,
          device: parsedUA.device.type || (parsedUA.os.name === 'Android' || parsedUA.os.name === 'iOS' ? 'mobile' : 'desktop'),
          referrerDomain,
          uniqueVisitorId: uniqueVisitorHash,
          sourceType
        }
      }),
      prisma.link.update({
        where: { id: link.id },
        data: { clicksCount: { increment: 1 } }
      })
    ]);
  } catch (trackingError) {
    // IMPORTANT: If analytics database is down or overloaded, 
    // DO NOT break the link redirection for the end user.
    console.error('Non-fatal Tracking Error:', trackingError);
  }

  // 5. Safely Redirect to WhatsApp
  return NextResponse.redirect(link.targetUrl);
}
