import { GtmForm } from '@/components/admin/GtmForm';
import { PageTitle } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/adminAuth';
import { getGtmId } from '@/lib/gtm';
import { prisma } from '@/lib/prisma';

export default async function AdminTagsPage() {
  await requireAdmin();
  const [id, old] = await Promise.all([getGtmId(), prisma.siteSettings.findUnique({ where: { id: 'global' } })]);
  const inOldCode = `${old?.headerCode ?? ''}${old?.footerCode ?? ''}`.match(/GTM-[A-Z0-9]{4,12}/)?.[0];
  return (
    <>
      <PageTitle title="Tag Manager">
        Adds Google Tag Manager to every public page. Login, register, dashboard and admin pages never load it, because tags could read passwords and client data.
      </PageTitle>
      {inOldCode && (
        <p className="mb-4 max-w-xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          The site code saved in the previous admin panel already loads {inOldCode}. Enter a different ID here only if you want both.
        </p>
      )}
      <GtmForm id={id ?? ''} />
    </>
  );
}
