import { NextRequest, NextResponse } from 'next/server';
import { isAdSlotName, resolveAd } from '@/lib/ads';

export async function GET(req: NextRequest) {
  const slot = req.nextUrl.searchParams.get('slot') ?? '';
  const device = req.nextUrl.searchParams.get('device') === 'mobile' ? 'mobile' : 'desktop';

  if (!isAdSlotName(slot)) return new NextResponse('Unknown slot', { status: 400 });

  const ad = await resolveAd(slot);

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="robots" content="noindex">
    <title>Advertisement</title>
    <style>
      html, body { margin: 0; height: 100%; overflow: hidden; background: transparent; }
      body { display: flex; justify-content: center; align-items: center; }
      img { max-width: 100%; max-height: 100%; object-fit: contain; }
    </style>
  </head>
  <body>${ad?.[device] ?? ''}</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex',
    },
  });
}
