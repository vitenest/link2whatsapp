import Link from 'next/link';
import { INDUSTRIES, TOOLS } from '@/lib/site';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#054C44] border-t border-[#054C44] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Link2WhatsApp home" className="mb-4 inline-block rounded text-white transition-opacity hover:opacity-80">
              <Logo />
            </Link>
            <p className="text-white/80 mb-6 max-w-sm">
              Free WhatsApp tools for links, QR codes, widgets and analytics.
            </p>
            <p className="text-sm text-white/75 max-w-md">
              Disclaimer: Link2WhatsApp is an independent service and is not affiliated with or endorsed by WhatsApp or Meta.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Tools</h2>
            <ul className="space-y-3 text-sm">
              {TOOLS.map((item) => (
                <li key={item.slug}><Link href={item.slug} className="text-white/80 hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">By industry</h2>
            <ul className="space-y-3 text-sm">
              {INDUSTRIES.map((item) => (
                <li key={item.slug}><Link href={item.slug} className="text-white/80 hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Resources</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/guides" className="text-white/80 hover:text-white transition-colors">Guides</Link></li>
              <li><Link href="/whatsapp-country-codes" className="text-white/80 hover:text-white transition-colors">Country codes</Link></li>
              <li><Link href="/faq" className="text-white/80 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-white/80 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-white/80 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">More Free Tools</h2>
            <p className="text-sm text-white/80 mb-4 leading-relaxed">
              Link2WhatsApp is part of the ViteNest ecosystem. Discover more premium free tools designed to boost your productivity.
            </p>
            <a href="https://vitenest.com/products" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-brand text-brand-ink px-4 py-2 rounded-lg text-sm font-bold hover:bg-white transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] w-full sm:w-auto">
              Explore All ViteNest Tools 
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>

        </div>
        
        <div className="border-t border-[#128C7E]/40 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/75 mb-4 md:mb-0 text-center md:text-left">
            &copy; {new Date().getFullYear()} Link2WhatsApp. All rights reserved. A product of <a href="https://vitenest.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#25D366] font-medium transition-colors">ViteNest</a>.
          </p>
          <p className="text-sm text-white/75 text-center md:text-right">
            Developed by <a href="https://viterank.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#25D366] font-medium transition-colors">ViteRank</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
