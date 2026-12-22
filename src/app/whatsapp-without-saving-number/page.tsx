import type { Metadata } from 'next';
import { DirectChatForm } from '@/components/chat/DirectChatForm';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { getPageContent, getSeoMetadata } from '@/lib/seo';

const seo = {
  title: 'Send WhatsApp Message Without Saving Number (Free)',
  description: 'Message any WhatsApp number without adding it to your contacts. Pick the country, type the number and open the chat. Free, no app and no signup.',
  slug: '/whatsapp-without-saving-number',
};

export function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(seo);
}

export default async function WithoutSavingNumberPage() {
  const content = await getPageContent(seo.slug, {
    h1: 'Send a WhatsApp message without saving the number',
    intro: 'Type any number and open the chat. Nothing is added to your contacts.',
    directAnswer:
      'To message someone on WhatsApp without saving their number, pick their country, type the number and press Open chat. WhatsApp opens a chat with that number, and you press send. It works on Android, iPhone and WhatsApp Web.',
    faq: [
      {
        question: 'Can I send a WhatsApp message without adding the contact?',
        answer: 'Yes. A wa.me link opens a chat with any number that is on WhatsApp, saved or not. This page builds that link and opens it for you.',
      },
      {
        question: 'Can I do this without a website?',
        answer: 'Yes. Type https://wa.me/ in your browser, followed by the country code and number using digits only, for example https://wa.me/447911123456. You can also start a new chat in WhatsApp and search for the full number.',
      },
      {
        question: 'Will the other person know I did not save their number?',
        answer: 'WhatsApp does not tell them. They see your message like any other. If they have not saved you, they see your number and your profile name.',
      },
      {
        question: 'Why does it say the phone number is not on WhatsApp?',
        answer: 'Either that number has no WhatsApp account or it was typed wrongly. Check the country, and leave out the country code because it is added for you.',
      },
      {
        question: 'Do you store the numbers I type?',
        answer: 'No. The link is built in your browser and opens WhatsApp directly. The number is not sent to our server.',
      },
    ],
  });

  return (
    <SeoPageStructure
      content={content}
      howItWorks="WhatsApp has an official feature called click to chat. Any address that starts with wa.me followed by a full phone number opens a chat with that number. This page puts the country code and number together in the right format, adds your message if you wrote one, and opens it."
      stepByStep={[
        "Choose the country of the person you want to message.",
        'Type their number without the country code. Spaces, dashes and a leading zero are fine.',
        'Add a message if you like. You can still edit it in WhatsApp.',
        'Press Open chat. On a phone the WhatsApp app opens. On a computer you can use the desktop app or WhatsApp Web.',
        'Check the chat and press send.',
      ]}
      useCases={[
        { title: 'Marketplace buyers and sellers', description: 'Ask about a listing without filling your contacts with one-time numbers.' },
        { title: 'Deliveries and drivers', description: 'Send your location or gate code to someone you will message once.' },
        { title: 'New customers', description: 'Reply to a number from a form or missed call straight away.' },
        { title: 'Privacy', description: 'If your privacy settings limit your profile photo or status to contacts, an unsaved person does not see them.' },
      ]}
      importantNotes={[
        'The number must have a WhatsApp or WhatsApp Business account.',
        'You always press send yourself. This page cannot send messages for you.',
        'Message people who expect to hear from you. WhatsApp can limit accounts that are reported for spam.',
      ]}
      relatedTools={[
        { name: 'WhatsApp link generator for your own number', url: '/' },
        { name: 'WhatsApp message templates', url: '/whatsapp-message-generator' },
        { name: 'WhatsApp country codes', url: '/whatsapp-country-codes' },
      ]}
    >
      <DirectChatForm />
    </SeoPageStructure>
  );
}
