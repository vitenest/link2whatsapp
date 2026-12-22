import { JsonLd } from '@/components/seo/JsonLd';
import { pageSchema } from '@/lib/schema';
import { TOOLS } from '@/lib/site';
import { AdPlace } from '@/components/ads/AdPlace';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { overlap, PageHero } from '@/components/layout/PageHero';
import { ToolGrid } from '@/components/seo/ToolGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Free WhatsApp Tools: Links, QR Codes, Widgets & More',
  description: 'Free WhatsApp tools in one place: link generator, QR codes, chat widget, website button, message templates, direct chat and click tracking.',
  slug: '/tools',
});

export default function ToolsPage() {
  return (
    <div className="pb-20">
      <JsonLd data={pageSchema({ type: 'CollectionPage', name: 'Free WhatsApp tools', slug: '/tools', items: TOOLS })} />
      <PageHero
        crumbs={[{ name: 'Tools', slug: '/tools' }]}
        title="Free WhatsApp tools"
        intro="Everything here is free and unlimited. You only need an account to track clicks."
        roomBelow
      >
        <AdPlace name="above-tool" className="mt-8" />
      </PageHero>
      <div className={overlap}>
        <ToolLayoutWithAds>
          <ToolGrid />
        </ToolLayoutWithAds>
      </div>
    </div>
  );
}
