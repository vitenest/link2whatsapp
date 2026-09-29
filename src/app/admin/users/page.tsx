import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Search, UserCheck, UserX, Eye } from 'lucide-react';

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string };
}) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const q = searchParams.q || '';
  const statusFilter = searchParams.status || 'ALL';

  // Build query
  const where: any = {};
  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } }
    ];
  }
  if (statusFilter === 'ACTIVE') where.isActive = true;
  if (statusFilter === 'DISABLED') where.isActive = false;

  const users = await prisma.user.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { links: true, campaigns: true }
      }
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in pb-12">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Users Management</h1>
          <p className="text-gray-500 mt-1">Manage accounts, view activity, and enforce policies.</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center">
        <form className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            name="q"
            defaultValue={q}
            placeholder="Search by name or email..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 text-sm"
          />
          {statusFilter && <input type="hidden" name="status" value={statusFilter} />}
          <button type="submit" className="hidden">Search</button>
        </form>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">Status:</span>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Link 
              href={`/admin/users?q=${q}&status=ALL`}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${statusFilter === 'ALL' ? 'bg-white shadow-sm font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              All
            </Link>
            <Link 
              href={`/admin/users?q=${q}&status=ACTIVE`}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${statusFilter === 'ACTIVE' ? 'bg-white shadow-sm font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Active
            </Link>
            <Link 
              href={`/admin/users?q=${q}&status=DISABLED`}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${statusFilter === 'DISABLED' ? 'bg-white shadow-sm font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Disabled
            </Link>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-500">User</th>
                <th className="px-6 py-4 font-semibold text-gray-500">Email</th>
                <th className="px-6 py-4 font-semibold text-gray-500 text-right">Links</th>
                <th className="px-6 py-4 font-semibold text-gray-500">Joined</th>
                <th className="px-6 py-4 font-semibold text-gray-500 text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{user.name || 'Anonymous User'}</div>
                    <div className="text-xs text-gray-400 mt-0.5 font-mono">{user.id}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{user.email || 'N/A'}</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">{user._count.links}</td>
                  <td className="px-6 py-4 text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center">
                    {user.isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                        <UserCheck size={14} /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                        <UserX size={14} /> Disabled
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/admin/users/${user.id}`}
                      className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No users found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
