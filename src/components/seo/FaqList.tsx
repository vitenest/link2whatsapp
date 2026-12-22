import { faqSchema } from '@/lib/schema';
import { JsonLd } from './JsonLd';

/** Native <details>, so every answer is in the HTML for search engines and works without JavaScript. */
export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="not-prose divide-y divide-gray-200 border-y border-gray-200">
      <JsonLd data={faqSchema(items)} />
      {items.map((item, i) => (
        <details key={item.question} open={i === 0} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold text-gray-900">{item.question}</h3>
            <span aria-hidden="true" className="text-2xl leading-none text-brand-dark transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-prose leading-relaxed text-gray-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
