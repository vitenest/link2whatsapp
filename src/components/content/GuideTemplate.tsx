import Link from 'next/link';
import { ReactNode } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface GuidePageProps {
  title: string;
  description: string;
  directAnswer: ReactNode;
  toolLink: string;
  toolName: string;
  howItWorks: string[];
  steps: { title: string; description: string }[];
  examples: { title: string; content: string }[];
  useCases: string[];
  importantNotes: string[];
  faqs: { q: string; a: string }[];
  relatedTools: { name: string; url: string }[];
}

export function GuideTemplate({ data }: { data: GuidePageProps }) {
  return (
    <div className="flex flex-col items-center overflow-x-hidden bg-white pb-24">
      {/* Hero Section */}
      <section className="w-full bg-brand-deep pt-24 pb-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            {data.title}
          </h1>
          <p className="text-xl text-brand-mist leading-relaxed max-w-2xl mx-auto mb-10">
            {data.description}
          </p>
          <div className="bg-white/10 p-6 md:p-8 rounded-2xl border border-white/20 text-left backdrop-blur-sm max-w-3xl mx-auto shadow-xl">
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-4">The Short Answer</h2>
            <div className="text-white text-lg md:text-xl font-medium leading-relaxed">
              {data.directAnswer}
            </div>
            <div className="mt-8">
              <Link 
                href={data.toolLink} 
                className="inline-flex items-center gap-2 bg-brand text-brand-ink px-6 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-brand-deep transition-colors"
              >
                Use the {data.toolName} Now <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full max-w-4xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-16">
          
          {/* Step by Step */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Step-by-Step Guide</h2>
            <div className="space-y-8">
              {data.steps.map((step, i) => (
                <div key={i} className="flex">
                  <div className="mr-6 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center font-bold text-lg border-2 border-brand-dark">
                      {i + 1}
                    </div>
                    {i !== data.steps.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-4"></div>}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Examples */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Examples</h2>
            <div className="grid gap-6">
              {data.examples.map((ex, i) => (
                <div key={i} className="bg-gray-50 border border-gray-200 p-6 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">{ex.title}</h4>
                  <code className="text-brand-deep bg-brand-soft px-2 py-1 rounded block w-full overflow-x-auto whitespace-pre-wrap text-sm">
                    {ex.content}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {data.faqs.map((faq, i) => (
                <div key={i} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-10">
          
          {/* How it Works */}
          <div className="bg-canvas p-6 rounded-2xl border border-[#E5E7EB]">
            <h3 className="text-xl font-bold text-gray-900 mb-4">How it Works</h3>
            <ul className="space-y-3">
              {data.howItWorks.map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-brand mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Use Cases */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Use Cases</h3>
            <ul className="space-y-3">
              {data.useCases.map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-brand-dark mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Notes */}
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
            <h3 className="text-xl font-bold text-amber-900 mb-4">Important Notes</h3>
            <ul className="space-y-3">
              {data.importantNotes.map((item, i) => (
                <li key={i} className="text-amber-800 text-sm leading-relaxed" style={{ listStyleType: 'disc', marginLeft: '1rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Related Tools */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Related Tools</h3>
            <div className="flex flex-col gap-3">
              {data.relatedTools.map((tool, i) => (
                <Link key={i} href={tool.url} className="text-brand-dark hover:underline font-medium flex items-center justify-between group">
                  {tool.name}
                  <ArrowRight size={16} className="text-transparent group-hover:text-brand-dark transition-colors" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
