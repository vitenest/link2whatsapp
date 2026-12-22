import { Fragment } from 'react';
import Link from 'next/link';
import { AdPlace } from '@/components/ads/AdPlace';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { PageHero } from '@/components/layout/PageHero';
import { FaqList } from '@/components/seo/FaqList';
import { COUNTRIES, type Country } from '@/lib/countries';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'WhatsApp Country Codes List: Number Format by Country',
  description: 'Find any WhatsApp country code and see how to write the number in a wa.me link. Full list from +1 to +998, without the plus sign or leading zeros.',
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

  // An ad place after about every 40 countries, always between two letters.
  const adBefore = new Set<string>();
  let sinceAd = 0;
  for (const [letter, countries] of groups) {
    if (sinceAd >= 40) {
      adBefore.add(letter);
      sinceAd = 0;
    }
    sinceAd += countries.length;
  }

  return (
    <div className="pb-20">
      <PageHero
        crumbs={[{ name: 'Tools', slug: '/tools' }, { name: 'Country codes', slug: '/whatsapp-country-codes' }]}
        title="WhatsApp country codes"
        intro={
          <>
            <p>
              To write a number in a WhatsApp link, put the country code first, then the number without its leading zero. Use digits only: no
              plus sign, spaces or dashes.
            </p>
            <p className="mt-4 text-lg">
              Rather not format it yourself? The <Link href="/whatsapp-link-generator" className="font-semibold text-white underline">WhatsApp link generator</Link> does it for you.
            </p>
          </>
        }
      />
      <AdPlace name="above-tool" className="px-4 pt-10" />
      <div className="h-10" />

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
              <Fragment key={letter}>
              {adBefore.has(letter) && (
                <tbody><tr><td colSpan={3} className="p-0"><AdPlace name="in-content" className="py-6" /></td></tr></tbody>
              )}
              <tbody id={letter} className="divide-y divide-gray-100 border-b border-gray-200 last:border-0">
                {countries.map((c) => (
                  <tr key={c.iso}>
                    <th scope="row" className="px-4 py-3 font-medium text-gray-900 sm:px-6">{c.name}</th>
                    <td className="px-4 py-3 tabular-nums text-gray-800 sm:px-6">{c.dial}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-sm text-gray-700 sm:px-6">wa.me/{c.dial.slice(1)}<span className="text-gray-500">number</span></td>
                  </tr>
                ))}
              </tbody>
              </Fragment>
            ))}
          </table>
        </div>
      </ToolLayoutWithAds>

      <AdPlace name="section-1" className="mt-12 px-4" />

      <section className="mx-auto mt-16 max-w-3xl px-4">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900">Common questions</h2>
        <FaqList items={FAQ} />
      </section>
    </div>
  );
}
