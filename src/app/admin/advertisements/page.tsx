import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';

export default async function Page() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-gray-800 capitalize">advertisements</h2>
      <p className="text-gray-600">This section is currently under development.</p>
    </div>
  );
}
