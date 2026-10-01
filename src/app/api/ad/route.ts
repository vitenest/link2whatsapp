import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const slotName = req.nextUrl.searchParams.get('slot');
  const device = req.nextUrl.searchParams.get('device') || 'desktop';
  
  if (!slotName) return new NextResponse('Missing slot', { status: 400 });
  
  let adCode = '';
  try {
    const slot = await prisma.adSlot.findUnique({ where: { slot: slotName } });
    if (slot && slot.enabled) {
      adCode = device === 'mobile' ? slot.mobileCode || '' : slot.desktopCode || '';
    }
  } catch (err) {
    return new NextResponse('Database Error', { status: 500 });
  }

  // Handle Image Ads (Structured Comments)
  const isImageAd = adCode.match(/<!-- \[IMAGE_AD\] (.+?) -->/);
  // Remove the comment for clean rendering if needed, though browsers ignore comments

  const html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Advertisement</title>
    <style>
      body {
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: transparent;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100vw;
        height: 100vh;
      }
      a {
        display: block;
        width: 100%;
        height: 100%;
        text-align: center;
      }
      img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
    </style>
  </head>
  <body>
    ${adCode}
  </body>
</html>`;

  return new NextResponse(html, {
    headers: { 
      'Content-Type': 'text/html',
      'Cache-Control': 'no-store, max-age=0'
    },
  });
}
