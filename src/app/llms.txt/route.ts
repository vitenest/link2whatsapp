import { GUIDES } from '@/lib/guides';
import { CONTACT_URL, INDUSTRIES, SITE_NAME, SITE_URL, TOOLS } from '@/lib/site';

export const dynamic = 'force-static';

const list = (items: { name: string; slug: string; description: string }[]) =>
  items.map((i) => `- [${i.name}](${SITE_URL}${i.slug}): ${i.description}`).join('\n');

export function GET() {
  const content = `# ${SITE_NAME}

> Free, unlimited WhatsApp tools: links, QR codes, chat widgets, buttons and message templates. No signup is needed to create them. A free account adds click tracking.

${SITE_NAME} is independent. It is not affiliated with or endorsed by WhatsApp or Meta.

## How a WhatsApp link works

- Format: https://wa.me/<number>, where <number> is the country code plus the phone number, digits only.
- Leave out "+", spaces, dashes, brackets and leading zeros. UK number 07911 123456 becomes https://wa.me/447911123456
- To pre-fill a message, add ?text= and the URL-encoded message.
- Links work with WhatsApp and WhatsApp Business on Android, iPhone, web and desktop.

## Tools

${list(TOOLS)}
- [WhatsApp Country Codes](${SITE_URL}/whatsapp-country-codes): Dial code and wa.me format for every country.

## Guides

${list(GUIDES.map((g) => ({ name: g.title, slug: `/guides/${g.slug}`, description: g.description })))}

## By industry

${list(INDUSTRIES)}

## More

- [FAQ](${SITE_URL}/faq)
- [About](${SITE_URL}/about)
- [Contact](${CONTACT_URL})
`;

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
