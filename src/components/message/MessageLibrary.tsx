import { Fragment } from 'react';
import { AdPlace } from '@/components/ads/AdPlace';
import { CopyButton } from '@/components/shared/CopyButton';
import { messageTemplates, type MessageTemplate } from './templates';

/** Every template as plain HTML, so people and search engines can read them all. */
export function MessageLibrary() {
  const groups = new Map<string, MessageTemplate[]>();
  for (const t of messageTemplates) groups.set(t.category, [...(groups.get(t.category) ?? []), t]);

  return (
    <section>
      <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">{messageTemplates.length} WhatsApp message templates to copy</h2>
      <p className="mt-4 text-gray-700">Replace the words in [brackets] with your own details before you send.</p>
      {[...groups].map(([category, templates], i) => (
        <Fragment key={category}>
        {i > 0 && i % 2 === 0 && <AdPlace name="in-content" className="pt-8" />}
        <div className="mt-8">
          <h3 className="m-0 text-xl font-bold text-gray-900">{HEADINGS[category] ?? `${category} messages`}</h3>
          <ul className="mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {templates.map((t) => (
              <li key={t.id} className="m-0 flex flex-col rounded-3xl rounded-tl-md bg-brand-mist p-5 text-brand-ink">
                <p className="!m-0 flex-1 text-base">{t.template}</p>
                <CopyButton text={t.template} label="Copy" className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-deep hover:underline" />
              </li>
            ))}
          </ul>
        </div>
        </Fragment>
      ))}
    </section>
  );
}

const HEADINGS: Record<string, string> = {
  Greeting: 'WhatsApp Business greeting messages',
  Away: 'WhatsApp away messages',
  Reviews: 'Review request messages',
  Appointments: 'Appointment reminder messages',
  Bookings: 'Booking confirmation messages',
  Payments: 'Payment reminder messages',
  General: 'General business messages',
};
