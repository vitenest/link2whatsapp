import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#054C44] border-t border-[#054C44] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link href="/" className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-4 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#25D366] rounded max-w-fit hover:opacity-80 transition-opacity">
              <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              <span>Link<span className="text-[#25D366]">2</span>WhatsApp</span>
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
