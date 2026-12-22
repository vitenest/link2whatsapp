import { AdUnit } from '@/components/ads/AdUnit';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { ToolGrid } from '@/components/seo/ToolGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Free WhatsApp Tools: Links, QR Codes, Widgets & More | Link2WhatsApp',
  description: 'Six free WhatsApp tools in one place: link generator, QR code generator, chat widget, button generator, message templates and click tracking.',
  slug: '/tools',
});

export default function ToolsPage() {
  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto mb-10 max-w-5xl px-4">
        <Breadcrumbs crumbs={[{ name: 'Tools', slug: '/tools' }]} />
        <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">Free WhatsApp tools</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-700">
          Everything here is free and unlimited. You only need an account to track clicks.
        </p>
      </div>
      <AdUnit type="top" className="mb-10" />
      <ToolLayoutWithAds>
        <ToolGrid />
      </ToolLayoutWithAds>
    </div>
  );
}
