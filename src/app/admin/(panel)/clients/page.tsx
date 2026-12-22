import { type AdminSearch, formatDate, PAGE_SIZE, PageTitle, Pager, readSearch, SearchBox, Status, Table } from '@/components/admin/ui';
import { NewPasswordButton } from '@/components/admin/NewPasswordButton';
import { requireAdmin } from '@/lib/adminAuth';
import { prisma } from '@/lib/prisma';
import { setClientActive } from '../../actions';

export default async function AdminClientsPage({ searchParams }: { searchParams: AdminSearch }) {
  await requireAdmin();
  const { q, page } = await readSearch(searchParams);
  const match = { contains: q, mode: 'insensitive' as const };
  const where = q ? { OR: [{ email: match }, { name: match }] } : {};
  const [total, users] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: { id: true, name: true, email: true, isActive: true, createdAt: true, links: { select: { clicksCount: true } } },
    }),
  ]);

  return (
    <>
      <PageTitle title="Clients">A blocked client can&apos;t sign in, and all their short links stop working until you unblock them. If a client forgot their password, check that the request comes from the account&apos;s own email address before you give them a new one.</PageTitle>
      <SearchBox q={q} label="Search by name or email" />
      <Table head={['Client', 'Joined', 'Links', 'Clicks', 'Status', '']} empty={users.length === 0 && 'No clients found.'}>
        {users.map((user) => (
          <tr key={user.id}>
            <td><span className="block font-medium text-gray-900">{user.name || 'No name'}</span>{user.email}</td>
            <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
            <td className="tabular-nums">{user.links.length}</td>
            <td className="tabular-nums">{user.links.reduce((sum, link) => sum + link.clicksCount, 0).toLocaleString('en')}</td>
            <td><Status on={user.isActive} labels={['Active', 'Blocked']} /></td>
            <td className="text-right">
              <div className="flex items-center justify-end gap-4">
              <NewPasswordButton id={user.id} email={user.email ?? 'this client'} />
              <form action={setClientActive.bind(null, user.id, !user.isActive)}>
                <button className="font-semibold text-brand-deep underline">{user.isActive ? 'Block' : 'Unblock'}</button>
              </form>
              </div>
            </td>
          </tr>
        ))}
      </Table>
      <Pager page={page} total={total} q={q} />
    </>
  );
}
