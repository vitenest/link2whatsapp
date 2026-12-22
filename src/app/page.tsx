import Link from 'next/link';
import { Check } from 'lucide-react';
import { AdUnit } from '@/components/ads/AdUnit';
import { LinkGenerator } from '@/components/home/LinkGenerator';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { WhatsAppIcon } from '@/components/layout/Logo';
import { FaqList } from '@/components/seo/FaqList';
import { JsonLd } from '@/components/seo/JsonLd';
import { ToolGrid } from '@/components/seo/ToolGrid';
import { GUIDES } from '@/lib/guides';
import { toolSchema } from '@/lib/schema';
import { getSeoMetadata } from '@/lib/seo';
import { INDUSTRIES } from '@/lib/site';

const seo = {
  title: 'Free WhatsApp Link Generator, QR Codes & Chat Widgets | Link2WhatsApp',
  description:
    'Create a WhatsApp link with a pre-filled message in seconds. Free and unlimited, no signup. Also make QR codes, chat widgets and buttons, and track clicks.',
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
    question: 'How should I type my phone number?',
    answer:
      'Pick your country and type the rest of the number. Spaces, dashes and leading zeros are removed for you, because wa.me links accept digits only.',
  },
];

const STEPS = [
  { title: 'Enter your number', text: 'Pick your country and type your WhatsApp number.' },
  { title: 'Add a message', text: 'Write what customers will send you first. This part is optional.' },
  { title: 'Copy and share', text: 'Use the link or QR code anywhere you meet customers.' },
];

const section = 'defer w-full px-4 py-16 sm:px-6 md:py-20 lg:px-8';
const heading = 'text-3xl font-bold tracking-tight text-gray-900 text-balance md:text-4xl';

export default function Home() {
  return (
    <div className="w-full">
      <JsonLd data={toolSchema({ name: 'WhatsApp Link Generator', description: seo.description, slug: '' })} />

      <section className="bg-gradient-to-b from-brand-soft to-canvas pb-16 pt-10 md:pt-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            Free WhatsApp link generator
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-gray-700">
            Turn your number into a link that opens a WhatsApp chat, with your message already typed.
          </p>
        </div>
        <AdUnit type="top" className="my-8" />
        <div id="generator" className="mt-8">
          <ToolLayoutWithAds>
            <LinkGenerator resultAd={<AdUnit type="result" />} />
          </ToolLayoutWithAds>
        </div>
      </section>

      <section id="tools" className={`${section} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>More free WhatsApp tools</h2>
          <p className="mb-10 mt-3 max-w-2xl text-lg text-gray-700">Links, QR codes, widgets and messages that work together.</p>
          <ToolGrid />
        </div>
      </section>

      <AdUnit type="section" className="bg-white pb-12" />

      <section className={section}>
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>How to create a WhatsApp link</h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-deep font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-1 text-gray-700">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 max-w-3xl rounded-2xl border border-brand/30 bg-brand-soft p-6 text-gray-800">
            <p>
              A WhatsApp link looks like <code className="font-mono text-sm">https://wa.me/447911123456</code>. It is the country code plus
              the phone number, digits only. Anyone who opens it can message you without saving your number first.{' '}
              <Link href="/whatsapp-country-codes" className="font-semibold text-brand-deep underline">Find your country code</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="defer relative w-full overflow-hidden bg-brand-deep px-4 py-16 text-white sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">See which links bring you chats</h2>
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
            <Link href="/register" className="btn-primary shadow-none hover:!bg-white hover:!text-brand-deep">Create a free account</Link>
          </div>

          <figure className="rounded-2xl bg-white p-6 text-gray-900 shadow-2xl">
            <figcaption className="mb-5 flex items-center justify-between">
              <span className="font-bold">Link analytics</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Sample data</span>
            </figcaption>
            <div className="grid grid-cols-2 gap-4">
              {[['Clicks', '1,248'], ['QR scans', '412']].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-gray-200 bg-canvas p-4">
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

      <AdUnit type="section" className="py-12" />

      <section className={`${section} bg-white`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className={heading}>WhatsApp for your business</h2>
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
            <h2 className={heading}>Guides</h2>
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

      <AdUnit type="section" className="bg-white pb-12" />

      <section className={section}>
        <div className="mx-auto max-w-3xl">
          <h2 className={`${heading} mb-8`}>Frequently asked questions</h2>
          <FaqList items={FAQ} />
          <div className="mt-12 text-center">
            <a href="#generator" className="btn-primary"><WhatsAppIcon className="h-5 w-5" /> Create my WhatsApp link</a>
          </div>
        </div>
      </section>
    </div>
  );
}
