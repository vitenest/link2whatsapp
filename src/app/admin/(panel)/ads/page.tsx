import { PageTitle, Table } from '@/components/admin/ui';
import { AD_PLACES, VITENEST_SITE_KEY } from '@/config/ads';
import { requireAdmin } from '@/lib/adminAuth';

export default async function AdminAdsPage() {
  await requireAdmin();
  return (
    <>
      <PageTitle title="Ads">Ads are managed in ViteNest. This page lists the places this website offers.</PageTitle>
      <div className="card mb-8 p-6">
        <h2 className="text-lg font-bold text-gray-900">Fill the places</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-gray-800">
          <li>In ViteNest, open Link2WhatsApp and press <strong>Find ad places</strong>.</li>
          <li>In the tab that opens, visit a tool, a guide and an industry page, so that every place is found. Generate a link to find <code>before-result</code>.</li>
          <li>Go back to ViteNest and paste your ad code into each place, for PC, tablet and mobile.</li>
        </ol>
        <a href="https://vitenest.com/admin" target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">Open ViteNest</a>
        <p className="mt-4 text-sm text-gray-700">Site key: <code>{VITENEST_SITE_KEY}</code></p>
      </div>
      <Table head={['Place', 'Where it shows', 'Suggested size']} empty={false}>
        {Object.entries(AD_PLACES).map(([name, place]) => (
          <tr key={name}><td className="whitespace-nowrap font-mono">{name}</td><td>{place.where}</td><td className="whitespace-nowrap">{place.size}</td></tr>
        ))}
      </Table>
    </>
  );
}
