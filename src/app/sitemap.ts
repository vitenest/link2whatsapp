import { MetadataRoute } from 'next';

const BASE_URL = 'https://link2whatsapp.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/whatsapp-link-generator',
    '/whatsapp-qr-code-generator',
    '/whatsapp-button-generator',
    '/whatsapp-message-generator',
    '/whatsapp-campaign-tracker',
    '/whatsapp-for-ecommerce',
    '/whatsapp-for-restaurants',
    '/whatsapp-for-real-estate',
    '/whatsapp-for-agencies',
    '/whatsapp-for-local-businesses',
    '/whatsapp-for-service-businesses',
    '/guides',
    '/guides/how-to-create-a-whatsapp-link',
    '/guides/how-to-create-a-whatsapp-link-with-a-message',
    '/guides/how-to-create-a-whatsapp-qr-code',
    '/guides/how-to-add-whatsapp-to-a-website',
    '/guides/how-to-add-a-whatsapp-chat-button',
    '/guides/how-to-add-whatsapp-live-chat-to-a-website',
    '/guides/how-to-track-whatsapp-link-clicks',
    '/guides/how-to-track-whatsapp-qr-scans',
    '/guides/how-to-create-whatsapp-links-for-business',
    '/guides/how-to-use-whatsapp-links-for-marketing',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/faq',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.9,
  }));
}
