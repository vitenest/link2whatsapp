import Link from 'next/link';
import { AdUnit } from '@/components/ads/AdUnit';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { FaqList } from '@/components/seo/FaqList';
import { COUNTRIES, type Country } from '@/lib/countries';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'WhatsApp Country Codes: wa.me Number Format by Country | Link2WhatsApp',
  description: 'Find the dial code for any country and see exactly how to write a phone number in a WhatsApp wa.me link, without the plus sign or leading zeros.',
  slug: '/whatsapp-country-codes',
});

const FAQ = [
  {
    question: 'Do I need the plus sign in a WhatsApp link?',
    answer: 'No. A wa.me link accepts digits only, so write the country code without "+" or "00". For the United Kingdom use 44, not +44 or 0044.',
  },
  {
    question: 'Should I keep the zero at the start of my number?',
    answer: 'No. Remove the leading zero that you dial inside your country. The UK mobile number 07911 123456 becomes 447911123456.',
  },
  {
    question: 'Why do the United States and Canada have the same code?',
    answer: 'They share the +1 numbering plan. The area code that follows tells the networks which country the number belongs to.',
  },
];

export default function CountryCodesPage() {
  const groups = new Map<string, Country[]>();
  for (const country of COUNTRIES) {
    const letter = country.name.normalize('NFD')[0];
    groups.set(letter, [...(groups.get(letter) ?? []), country]);
  }

  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto mb-8 max-w-4xl px-4">
        <Breadcrumbs crumbs={[{ name: 'Tools', slug: '/tools' }, { name: 'Country codes', slug: '/whatsapp-country-codes' }]} />
        <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">WhatsApp country codes</h1>
        <p className="mt-4 text-lg text-gray-700">
          To write a number in a WhatsApp link, put the country code first, then the number without its leading zero. Use digits only: no
          plus sign, spaces or dashes.
        </p>
        <p className="mt-4 text-gray-700">
          Rather not format it yourself? The <Link href="/whatsapp-link-generator" className="font-semibold text-brand-deep underline">WhatsApp link generator</Link> does it for you.
        </p>
      </div>

      <AdUnit type="top" className="mb-8" />

      <ToolLayoutWithAds>
        <nav aria-label="Jump to letter" className="mb-6 flex flex-wrap gap-1.5">
          {[...groups.keys()].map((letter) => (
            <a key={letter} href={`#${letter}`} className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white font-semibold text-brand-deep hover:border-brand">
              {letter}
            </a>
          ))}
        </nav>
        <div className="card overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-gray-200 bg-canvas text-sm text-gray-700">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">Country</th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">Code</th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">WhatsApp link format</th>
              </tr>
            </thead>
            {[...groups].map(([letter, countries]) => (
              <tbody key={letter} id={letter} className="divide-y divide-gray-100 border-b border-gray-200 last:border-0">
                {countries.map((c) => (
                  <tr key={c.iso}>
                    <th scope="row" className="px-4 py-3 font-medium text-gray-900 sm:px-6">{c.name}</th>
                    <td className="px-4 py-3 tabular-nums text-gray-800 sm:px-6">{c.dial}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-sm text-gray-700 sm:px-6">wa.me/{c.dial.slice(1)}<span className="text-gray-500">number</span></td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </ToolLayoutWithAds>

      <section className="mx-auto mt-16 max-w-3xl px-4">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900">Common questions</h2>
        <FaqList items={FAQ} />
      </section>
    </div>
  );
}
