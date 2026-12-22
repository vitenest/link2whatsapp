import { type AdminSearch, formatDate, PAGE_SIZE, PageTitle, Pager, readSearch, SearchBox, Status, Table } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { setLinkActive } from '../../actions';

export default async function AdminLinksPage({ searchParams }: { searchParams: AdminSearch }) {
  await requireAdmin();
  const { q, page } = await readSearch(searchParams);
  const match = { contains: q, mode: 'insensitive' as const };
  const where = q ? { OR: [{ shortId: match }, { name: match }, { targetUrl: match }, { user: { email: match } }] } : {};
  const [total, links] = await Promise.all([
    prisma.link.count({ where }),
    prisma.link.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { user: { select: { email: true } } },
    }),
  ]);

  return (
    <>
      <PageTitle title="Links">The owner can turn a link back on. To stop someone for good, block the client instead.</PageTitle>
      <SearchBox q={q} label="Search by link, phone number or client" />
      <Table head={['Short link', 'Opens', 'Client', 'Created', 'Clicks', 'Status', '']} empty={links.length === 0 && 'No links found.'}>
        {links.map((link) => (
          <tr key={link.id}>
            <td><span className="block font-medium text-gray-900">{link.name || 'No name'}</span>/go/{link.shortId}</td>
            <td className="max-w-56 truncate" title={link.targetUrl}>{link.targetUrl}</td>
            <td>{link.user.email}</td>
            <td className="whitespace-nowrap">{formatDate(link.createdAt)}</td>
            <td className="tabular-nums">{link.clicksCount.toLocaleString('en')}</td>
            <td><Status on={link.isActive} labels={['On', 'Off']} /></td>
            <td className="whitespace-nowrap text-right">
              <form action={setLinkActive.bind(null, link.id, !link.isActive)}>
                <button className="font-semibold text-brand-deep underline">{link.isActive ? 'Turn off' : 'Turn on'}</button>
              </form>
            </td>
          </tr>
        ))}
      </Table>
      <Pager page={page} total={total} q={q} />
    </>
  );
}
