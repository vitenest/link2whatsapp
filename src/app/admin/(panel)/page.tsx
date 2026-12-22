import { formatDate, PageTitle, Table } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';

async function getStats() {
  const since = new Date();
  since.setUTCDate(since.getUTCDate() - 30);
  since.setUTCHours(0, 0, 0, 0);

  const [clients, newClients, links, allClicks, recent, archived, newest, activity] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: since } } }),
    prisma.link.count(),
    prisma.link.aggregate({ _sum: { clicksCount: true } }),
    prisma.clickEvent.count({ where: { timestamp: { gte: since } } }),
    // Older clicks are moved here, so the two never overlap.
    prisma.dailyAnalytics.aggregate({ _sum: { clicks: true }, where: { date: { gte: since } } }),
    prisma.user.findMany({ orderBy: { createdAt: 'desc' }, take: 8, select: { id: true, name: true, email: true, createdAt: true } }),
    prisma.adminLog.findMany({ orderBy: { timestamp: 'desc' }, take: 8 }),
  ]);
  return {
    cards: [
      ['Clients', clients],
      ['New clients, 30 days', newClients],
      ['Tracked links', links],
      ['Clicks, all time', allClicks._sum.clicksCount ?? 0],
      ['Clicks, 30 days', recent + (archived._sum.clicks ?? 0)],
    ] as const,
    newest,
    activity,
  };
}

export default async function AdminOverviewPage() {
  await requireAdmin();
  const { cards, newest, activity } = await getStats();

  return (
    <>
      <PageTitle title="Overview" />
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="card p-5">
            <dt className="text-sm text-gray-700">{label}</dt>
            <dd className="mt-1 text-3xl font-bold tabular-nums text-gray-900">{value.toLocaleString('en')}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900">Newest clients</h2>
          <Table head={['Client', 'Joined']} empty={newest.length === 0 && 'No clients yet.'}>
            {newest.map((user) => (
              <tr key={user.id}><td>{user.name || user.email}</td><td className="whitespace-nowrap">{formatDate(user.createdAt)}</td></tr>
            ))}
          </Table>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900">Admin activity</h2>
          <Table head={['Change', 'When']} empty={activity.length === 0 && 'Nothing changed yet.'}>
            {activity.map((entry) => (
              <tr key={entry.id}><td>{entry.details || entry.action}</td><td className="whitespace-nowrap">{formatDate(entry.timestamp)}</td></tr>
            ))}
          </Table>
        </section>
      </div>
    </>
  );
}
