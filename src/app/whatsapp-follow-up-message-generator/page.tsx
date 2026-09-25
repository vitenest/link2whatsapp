import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Whatsapp Follow Up Message Generator | Link2WhatsApp',
  description: 'Free WhatsApp tools for links, QR codes, widgets and analytics.',
};

export default function Page() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Whatsapp Follow Up Message Generator</h1>
      <p className="text-gray-600 text-lg">Content for whatsapp-follow-up-message-generator</p>
    </div>
  );
}
