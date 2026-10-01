import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import AdsForm from './AdsForm';

export default async function Page() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const rawSlots = await prisma.adSlot.findMany();
  const adSlots: Record<string, { desktopCode: string, mobileCode: string }> = {};
  
  rawSlots.forEach((slot) => {
    adSlots[slot.slot] = {
      desktopCode: slot.desktopCode || '',
      mobileCode: slot.mobileCode || ''
    };
  });

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Advertisement Management</h2>
      <p className="text-gray-600 mb-8">Manage the ad snippets injected into various slots across the application.</p>
      
      <AdsForm adSlots={adSlots} />
    </div>
  );
}
