import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#054C44] border-t border-[#054C44] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold text-[#25D366] mb-4 block focus:outline-none focus:ring-2 focus:ring-[#25D366] rounded max-w-fit">
              Link2WhatsApp
            </Link>
            <p className="text-white/70 mb-6 max-w-sm">
              Free WhatsApp tools for links, QR codes, widgets and analytics.
            </p>
            <p className="text-sm text-white/50 max-w-md">
              Disclaimer: Link2WhatsApp is an independent service and is not affiliated with or endorsed by WhatsApp or Meta.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Tools</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/whatsapp-link-generator" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">WhatsApp Link Generator</Link></li>
              <li><Link href="/whatsapp-qr-code-generator" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">WhatsApp QR Generator</Link></li>
              <li><Link href="/whatsapp-button-generator" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">WhatsApp Button Generator</Link></li>
              <li><Link href="/whatsapp-live-chat-widget" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">WhatsApp Chat Widget</Link></li>
              <li><Link href="/whatsapp-message-generator" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">WhatsApp Message Generator</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">Terms of Service</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/guides" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">Guides</Link></li>
              <li><Link href="/faq" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">FAQ</Link></li>
              <li><Link href="/about" className="text-white/70 hover:text-white transition-colors focus:outline-none focus:text-white">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">More Free Tools</h3>
            <p className="text-sm text-white/70 mb-4 leading-relaxed">
              Link2WhatsApp is part of the ViteNest ecosystem. Discover more premium free tools designed to boost your productivity.
            </p>
            <a href="https://vitenest.com/products" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#128C7E] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] w-full sm:w-auto">
              Explore All ViteNest Tools 
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>

        </div>
        
        <div className="border-t border-[#128C7E]/40 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/50 mb-4 md:mb-0 text-center md:text-left">
            &copy; {new Date().getFullYear()} Link2WhatsApp. All rights reserved. A product of <a href="https://vitenest.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#25D366] font-medium transition-colors">ViteNest</a>.
          </p>
          <p className="text-sm text-white/50 text-center md:text-right">
            Developed by <a href="https://viterank.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#25D366] font-medium transition-colors">ViteRank</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
