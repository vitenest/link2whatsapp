import { getAdminSession } from '@/lib/adminAuth';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { SettingsForm } from './SettingsForm';
import { Code, Settings } from 'lucide-react';

export const metadata = {
  title: 'Site Settings - Admin',
};

export default async function SettingsPage() {
  const session = await getAdminSession();
  
  if (!session) {
    redirect('/admin/login');
  }

  // Fetch current settings
  let settings = null;
  try {
    settings = await prisma.siteSettings.findUnique({
      where: { id: 'global' }
    });
  } catch (error) {
    // If the table doesn't exist yet, it'll throw. We can just pass null.
    console.error("Failed to fetch settings, maybe table not created:", error);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-sm">
          <Settings className="text-gray-700" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Site Settings</h1>
          <p className="text-gray-500">Manage global site configuration and custom code</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
          <Code size={18} className="text-gray-400" />
          <h2 className="font-semibold text-gray-800">Custom Code Injection</h2>
        </div>
        
        <div className="p-6">
          <p className="text-sm text-gray-500 mb-6">
            Inject custom HTML, CSS, or JavaScript directly into your site's header or footer. This is useful for analytics scripts (like Google Analytics), custom CSS overrides, or verification tags.
          </p>
          
          <SettingsForm initialSettings={settings} />
        </div>
      </div>
    </div>
  );
}
