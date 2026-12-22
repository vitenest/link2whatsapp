import React from 'react';
import Link from 'next/link';

export interface IndustryPageProps {
  content: {
    h1: string;
    intro: string;
    explanation: string;
    qrUseCases: string;
    trackingExamples: string;
  };
  useCases: { title: string; description: string }[];
  templates: { name: string; text: string }[];
  faq: { question: string; answer: string }[];
  GeneratorComponent: React.ComponentType<any>;
}

export function IndustryPageTemplate({ content, useCases, templates, faq, GeneratorComponent }: IndustryPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-16">
      <div className="bg-gradient-to-b from-blue-50 to-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            {content.h1}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {content.intro}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 w-full">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Your Tool</h2>
          <GeneratorComponent />
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none space-y-16">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 border-b pb-2">Why WhatsApp is Essential for this Industry</h2>
          <div className="text-gray-700 mt-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: content.explanation }} />
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 border-b pb-2">Top Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {useCases.map((uc, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-900 m-0 mb-2">{uc.title}</h3>
                <p className="text-gray-600 m-0 text-sm leading-relaxed">{uc.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 border-b pb-2">Ready-to-Use Message Templates</h2>
          <p className="text-gray-600 mt-4 mb-6">Copy and paste these templates into the generator above.</p>
          <div className="space-y-4">
            {templates.map((tpl, idx) => (
              <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-900 m-0 mb-2">{tpl.name}</h4>
                <code className="text-sm text-green-800 bg-white px-3 py-2 rounded block border border-green-100 font-mono">
                  {tpl.text}
                </code>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 not-prose">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Leveraging QR Codes</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-full">
              <p className="text-gray-700 leading-relaxed mb-4">{content.qrUseCases}</p>
              <Link href="/whatsapp-qr-code-generator" className="text-brand-deep font-medium hover:underline">
                Go to QR Code Generator &rarr;
              </Link>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tracking & Analytics</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-full">
              <p className="text-gray-700 leading-relaxed mb-4">{content.trackingExamples}</p>
              <Link href="/dashboard" className="text-brand-deep font-medium hover:underline">
                Sign in to view tracking dashboard &rarr;
              </Link>
            </div>
          </section>
        </div>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 border-b pb-2">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-6">
            {faq.map((item, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.question}</h3>
                <p className="text-gray-700 m-0">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
