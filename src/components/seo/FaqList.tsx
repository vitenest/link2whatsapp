import { Fragment } from 'react';
import { AdPlace } from '@/components/ads/AdPlace';
import { faqSchema } from '@/lib/schema';
import { JsonLd } from './JsonLd';

const AD_EVERY = 3;

/** Native <details>, so every answer is in the HTML for search engines and works without JavaScript. An ad place follows every third question. */
export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="not-prose space-y-3">
      <JsonLd data={faqSchema(items)} />
      {items.map((item, i) => (
        <Fragment key={item.question}>
        {i > 0 && i % AD_EVERY === 0 && <AdPlace name="in-content" className="py-4" />}
        <details open={i === 0} className="group rounded-2xl border border-gray-200 bg-white px-5 py-4 open:pb-5 md:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold text-gray-900">{item.question}</h3>
            <span aria-hidden="true" className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-mist text-xl leading-none text-brand-deep transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-prose leading-relaxed text-gray-700">{item.answer}</p>
        </details>
        </Fragment>
      ))}
    </div>
  );
}
