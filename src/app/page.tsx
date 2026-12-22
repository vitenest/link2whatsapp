import Link from 'next/link';
import { Check } from 'lucide-react';
import { AdPlace } from '@/components/ads/AdPlace';
import { AdsBetween } from '@/components/ads/AdsBetween';
import { LinkGenerator } from '@/components/home/LinkGenerator';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { overlap, PageHero } from '@/components/layout/PageHero';
import { WhatsAppIcon } from '@/components/layout/Logo';
import { FaqList } from '@/components/seo/FaqList';
import { JsonLd } from '@/components/seo/JsonLd';
import { ToolGrid } from '@/components/seo/ToolGrid';
import { GUIDES } from '@/lib/guides';
import { toolSchema } from '@/lib/schema';
import { getSeoMetadata } from '@/lib/seo';
import { INDUSTRIES } from '@/lib/site';

const seo = {
  title: 'WhatsApp Link Generator: Free wa.me Links With a Message',
  description: 'Free WhatsApp link generator. Enter your number, add a pre-filled message and copy your wa.me link and QR code in seconds. Unlimited, no signup.',
  slug: '',
};

export function generateMetadata() {
  return getSeoMetadata(seo);
}

const FAQ = [
  {
    question: 'How do I create a WhatsApp link?',
    answer:
      'Choose your country, enter your WhatsApp number, add an optional message and press Generate. You get a wa.me link that opens a chat with you. Copy it into your bio, website, ads or email signature.',
  },
  {
    question: 'Is the WhatsApp link generator free?',
    answer: 'Yes. Links, QR codes, buttons and chat widgets are free and unlimited, and you do not need an account to make them.',
  },
  {
    question: 'Does it work with WhatsApp Business?',
    answer: 'Yes. The link format is the same for WhatsApp and WhatsApp Business numbers.',
  },
  {
    question: 'Will my link or QR code expire?',
    answer:
      'A standard wa.me link or QR code does not expire. It works for as long as your number is active on WhatsApp. A tracked short link works for as long as you keep it in your dashboard.',
  },
  {
    question: 'How do I track clicks on a WhatsApp link?',
    answer:
      'Create a free account, turn on tracking when you generate a link, and share the short link you get. Your dashboard then shows clicks, devices and traffic sources.',
  },
  {
    question: 'How do I add a WhatsApp link to my Instagram bio?',
    answer:
      'Copy your link, open Instagram, choose Edit profile, then Links, and add it as an external link. Visitors who tap it land in a chat with you.',
  },
  {
    question: 'How should I type my phone number?',
    answer:
      'Pick your country and type the rest of the number. Spaces, dashes and leading zeros are removed for you, because wa.me links accept digits only.',
  },
];

const BENEFITS = ['No signup', 'QR code included', 'Works on phone and computer'];

const STEPS = [
  { title: 'Enter your number', text: 'Pick your country and type your WhatsApp number.' },
  { title: 'Add a message', text: 'Write what customers will send you first. This part is optional.' },
  { title: 'Copy and share', text: 'Use the link or QR code anywhere you meet customers.' },
];

const section = 'defer w-full px-4 py-16 sm:px-6 md:py-24 lg:px-8';
const heading = 'text-3xl font-bold tracking-tight text-gray-900 text-balance md:text-5xl';

export default function Home() {
  return (
    <div className="w-full">
      <JsonLd data={toolSchema({ name: 'WhatsApp Link Generator', description: seo.description, slug: '' })} />

      <AdsBetween className="py-10">
      <div>
        <PageHero
          title={
            <>
              Free{' '}
              <span className="inline-block whitespace-nowrap rounded-[0.35em] rounded-bl-none bg-brand px-[0.28em] pb-[0.14em] pt-[0.06em] text-brand-ink">
                WhatsApp link
              </span>{' '}
              generator
            </>
          }
          intro="Turn your number into a link that opens a WhatsApp chat, with your message already typed."
          roomBelow
        >
          <ul className="mt-5 hidden flex-wrap justify-center gap-x-7 gap-y-2 font-semibold sm:flex">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <Check size={18} strokeWidth={3} aria-hidden="true" className="text-brand" /> {benefit}
              </li>
            ))}
          </ul>
          <AdPlace name="above-tool" className="mt-7" />
        </PageHero>
        <div id="generator" className={overlap}>
          <ToolLayoutWithAds>
            <LinkGenerator />
          </ToolLayoutWithAds>
        </div>
      </div>

      <section id="tools" className={section}>
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>More free WhatsApp tools</h2>
          <p className="mb-10 mt-3 max-w-2xl text-lg text-gray-700">Links, QR codes, widgets and messages that work together.</p>
          <ToolGrid lead />
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>How to create a WhatsApp link</h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="text-6xl font-bold leading-none tracking-tight text-brand">{i + 1}</span>
                <div className="mt-4">
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-1 text-gray-700">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 max-w-3xl rounded-3xl rounded-tl-md bg-brand-mist p-6 text-lg text-brand-ink md:p-8">
            <p>
              A WhatsApp link looks like <code className="font-mono text-sm">https://wa.me/447911123456</code>. It is the country code plus
              the phone number, digits only. Anyone who opens it can message you without saving your number first.{' '}
              <Link href="/whatsapp-country-codes" className="font-semibold text-brand-deep underline">Find your country code</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="defer doodle w-full overflow-hidden bg-brand-deep px-4 py-16 text-white sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">See which links bring you chats</h2>
            <p className="mt-4 text-lg text-brand-mist">
              Turn on tracking and share a short link. Your free dashboard shows what happens next.
            </p>
            <ul className="my-8 space-y-3">
              {['Total clicks and unique visitors', 'Mobile, desktop and tablet', 'Traffic sources such as Instagram or Facebook', 'Clicks by day and by campaign'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check size={20} className="flex-shrink-0 text-brand" /> {item}
                </li>
              ))}
            </ul>
            <Link href="/register" className="btn-primary">Create a free account</Link>
          </div>

          <figure className="rounded-3xl bg-white p-6 text-gray-900 md:p-8">
            <figcaption className="mb-5 flex items-center justify-between">
              <span className="font-bold">Link analytics</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Sample data</span>
            </figcaption>
            <div className="grid grid-cols-2 gap-4">
              {[['Clicks', '1,248'], ['QR scans', '412']].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-canvas p-5">
                  <div className="text-sm text-gray-600">{label}</div>
                  <div className="text-3xl font-bold tabular-nums">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4 text-sm">
              {[['Instagram', 45], ['Facebook', 32], ['QR code', 23]].map(([label, value]) => (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between"><span>{label}</span><span className="font-semibold tabular-nums">{value}%</span></div>
                  <div className="h-2 rounded-full bg-gray-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${value}%` }} /></div>
                </div>
              ))}
            </div>
          </figure>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">WhatsApp for your business</h2>
            <ul className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {INDUSTRIES.map((industry) => (
                <li key={industry.slug}>
                  <Link href={industry.slug} className="group block py-4">
                    <span className="font-bold text-gray-900 group-hover:text-brand-deep group-hover:underline">{industry.name}</span>
                    <span className="block text-gray-700">{industry.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Guides</h2>
            <ul className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {GUIDES.slice(0, 6).map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/guides/${guide.slug}`} className="group block py-4">
                    <span className="font-bold text-gray-900 group-hover:text-brand-deep group-hover:underline">{guide.title}</span>
                    <span className="block truncate text-gray-700">{guide.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-3xl">
          <h2 className={`${heading} mb-8`}>Frequently asked questions</h2>
          <FaqList items={FAQ} />
          <div className="mt-12 text-center">
            <a href="#generator" className="btn-primary"><WhatsAppIcon className="h-5 w-5" /> Create my WhatsApp link</a>
          </div>
        </div>
      </section>
      </AdsBetween>
    </div>
  );
}
