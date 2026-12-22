import { SeoForm } from '@/components/admin/SeoForm';
import { PageTitle } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { SEO_PAGES } from '@/lib/seoPages';

export default async function AdminSeoPage() {
  await requireAdmin();
  const saved = await prisma.pageSEO.findMany({ select: { slug: true, metaTitle: true, metaDescription: true } });
  return (
    <>
      <PageTitle title="SEO">Change how a page appears in Google. Leave a field empty to use the built-in text.</PageTitle>
      <div className="space-y-3">
        {SEO_PAGES.map((page) => {
          const row = saved.find((r) => r.slug === page.slug);
          return <SeoForm key={page.slug} {...page} title={row?.metaTitle ?? ''} description={row?.metaDescription ?? ''} />;
        })}
      </div>
    </>
  );
}
