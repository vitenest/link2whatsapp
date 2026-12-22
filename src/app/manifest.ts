import type { MetadataRoute } from 'next';
import { SITE_NAME } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: free WhatsApp tools`,
    short_name: SITE_NAME,
    description: 'Create WhatsApp links, QR codes, chat widgets and buttons.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7FAF8',
    theme_color: '#075E54',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
