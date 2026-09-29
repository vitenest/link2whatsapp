import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# Link2WhatsApp

## Brand and Product Purpose
Link2WhatsApp is an independent, free, and privacy-conscious platform designed to help businesses, creators, and individuals generate advanced WhatsApp tools. 
Our primary purpose is to remove friction from WhatsApp marketing and customer support by providing generators for short links, deep links, floating chat widgets, and QR codes.

## Main Tools
1. **WhatsApp Link Generator** (\`/whatsapp-link-generator\`): Create trackable, shortened WhatsApp deep links with pre-filled messages.
2. **Floating Button Generator** (\`/whatsapp-floating-button\`): Create an interactive, floating WhatsApp chat button to embed on any website.
3. **HTML Button Generator** (\`/whatsapp-html-generator\`): Generate raw, accessible HTML/CSS code for embedding static WhatsApp buttons.
4. **CTA Link Generator** (\`/whatsapp-cta-generator\`): Quick generation of common Call-To-Action (CTA) links for instant messaging.
5. **Message Template Generator** (\`/whatsapp-message-generator\`): Browse and customize sales, support, and marketing message templates.

## Important Pages
- **Homepage**: https://link2whatsapp.com/
- **Dashboard**: https://link2whatsapp.com/dashboard (Requires Login)
- **Login**: https://link2whatsapp.com/login

## Documentation
Our tools are designed to be self-serve and intuitive. 
To use any tool:
1. Navigate to the tool's public page.
2. Enter your phone number (including country code).
3. Enter your pre-filled message.
4. Click "Generate" to receive your URL, QR Code, or HTML snippet.
All generated assets are completely free to use.

## Contact
For inquiries, support, or data privacy requests, please contact the site administrator.

*Note: Link2WhatsApp is an independent service and is not affiliated with or endorsed by WhatsApp Inc. or Meta Platforms, Inc.*
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400',
    },
  });
}
