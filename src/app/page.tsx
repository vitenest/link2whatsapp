import Link from 'next/link';
import { LinkGenerator } from '@/components/home/LinkGenerator';
import { AdUnit } from '@/components/ads/AdUnit';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-x-hidden">
      
      {/* 1. & 2. HERO & GENERATOR */}
      <section className="w-full bg-gradient-to-b from-[#E8F8F0] to-[#F7FAF8] pt-16 md:pt-24 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 relative min-h-[75vh] flex flex-col justify-start">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-[#DCF8C6] opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#25D366] opacity-10 blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 flex-grow flex flex-col justify-center w-full">
          <div>
            <p className="text-xs md:text-[15px] font-bold tracking-widest text-[#128C7E] uppercase mb-3 md:mb-6">
              EVERYTHING YOU NEED FOR WHATSAPP
            </p>
            <h1 className="text-[2.75rem] md:text-[3.4rem] font-bold text-gray-900 tracking-tight mb-4 md:mb-8 leading-[1.15] md:leading-[1.3]">
              Create. Share. Track. <br className="hidden md:block" />
              <span className="text-[#25D366]">WhatsApp.</span>
            </h1>
            <p className="text-[1.1rem] md:text-[1.42rem] text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto leading-snug md:leading-[1.8] px-2">
              Generate WhatsApp links, QR codes, buttons and chat widgets instantly.
            </p>
            
            <div className="inline-flex items-center justify-center bg-white/80 backdrop-blur-sm px-5 md:px-6 py-4 md:py-4 rounded-2xl md:rounded-full shadow-sm border border-[#E5E7EB] mb-8 md:mb-12 w-full sm:w-auto">
              <svg className="w-6 h-6 text-[#25D366] flex-shrink-0 mr-3 hidden md:block" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div className="text-[14px] md:text-[16px] font-medium text-gray-700 leading-loose md:leading-normal text-left md:text-center space-y-1 md:space-y-0">
                <span className="flex md:inline items-center justify-center md:justify-start">
                  <svg className="w-4 h-4 text-[#25D366] inline-block mr-2 md:hidden flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Unlimited use <span className="hidden md:inline mx-1">&middot;</span>
                </span>
                <span className="flex md:inline items-center justify-center md:justify-start">
                  <svg className="w-4 h-4 text-[#25D366] inline-block mr-2 md:hidden flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  No signup to create <span className="hidden md:inline mx-1">&middot;</span>
                </span>
                <span className="flex md:inline items-center justify-center md:justify-start">
                  <svg className="w-4 h-4 text-[#25D366] inline-block mr-2 md:hidden flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Tracking included at no cost
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Banner Ad before Tool */}
        <div className="mt-4 mb-12 flex justify-center relative z-20">
          <AdUnit type="top" />
        </div>

        {/* Interactive Link Generator Component */}
        <div className="relative -mb-48 z-20 w-full">
          <ToolLayoutWithAds>
            <LinkGenerator />
          </ToolLayoutWithAds>
        </div>
      </section>

      {/* Spacing for the overlapping generator component */}
      <div className="h-48 w-full bg-white"></div>

      {/* 3. ADVERTISEMENT */}
      <section className="w-full bg-white py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <AdUnit type="section" />
        </div>
      </section>

      {/* 4. POPULAR WHATSAPP TOOLS */}
      <section id="tools" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore WhatsApp Tools</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Create links, QR codes, buttons, widgets and messages for your WhatsApp workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tool 1 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Link Generator</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Create short, customized wa.me links with pre-filled messages. Perfect for Instagram bios and ads.</p>
              <Link href="/whatsapp-link-generator" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                Create Link
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            {/* Tool 2 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp QR Generator</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Turn your number into a scannable QR code. Download in high resolution for print materials.</p>
              <Link href="/whatsapp-qr-code-generator" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                Generate QR
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            {/* Tool 3 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Chat Widget</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Add a floating WhatsApp button to your website. Boost conversions by letting visitors chat instantly.</p>
              <Link href="/whatsapp-button-generator" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                Get Widget
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            {/* Tool 4 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Button Generator</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Generate HTML code for a beautiful WhatsApp click-to-chat button to embed anywhere.</p>
              <Link href="/whatsapp-button-generator" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                Design Button
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            {/* Tool 5 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Message Generator</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Draft complex formatted messages for sales, support, or follow-ups and generate direct links.</p>
              <Link href="/whatsapp-message-generator" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                Draft Message
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            {/* Tool 6 */}
            <div className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Link Tracker</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Advanced analytics for your links. Know exactly where your chat requests are coming from.</p>
              <Link href="/whatsapp-campaign-tracker" className="text-[#128C7E] font-bold hover:text-[#075E54] flex items-center group">
                View Analytics
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ADVERTISEMENT */}
      <section className="w-full bg-white pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          <AdUnit type="section" />
        </div>
      </section>

      {/* 5. TRACKING SECTION */}
      <section className="w-full bg-[#075E54] text-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#128C7E] rounded-full opacity-50 blur-3xl"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Track Your WhatsApp Links</h2>
            <p className="text-xl text-[#DCF8C6] mb-8 leading-relaxed">
              Create trackable WhatsApp links and understand exactly how people reach your WhatsApp chat. Stop guessing what works.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Clicks & Conversions', 'Geographic Locations (Countries)', 'Device Types (Mobile vs Desktop)', 'Traffic Sources (Instagram, Facebook, Direct)', 'Time & Dates', 'QR Code Scans'].map((feature, i) => (
                <li key={i} className="flex items-center text-lg">
                  <svg className="w-6 h-6 text-[#25D366] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/register" className="w-full sm:w-auto bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#128C7E] transition-all text-center">
                Track Your Links
              </Link>
              <p className="text-sm text-white/70">Tracking is included at no cost.</p>
            </div>
          </div>
          
          <div className="bg-white/10 p-2 rounded-2xl border border-white/20 backdrop-blur-sm transform rotate-1 hover:rotate-0 transition-transform duration-500">
            {/* Mock Dashboard UI */}
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden text-gray-800">
              <div className="border-b border-gray-100 bg-gray-50 px-6 py-4 flex items-center justify-between">
                <div className="font-bold">Link Analytics</div>
                <div className="text-sm text-gray-500">Last 7 days</div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-sm text-gray-500 mb-1">Total Clicks</div>
                    <div className="text-3xl font-bold text-gray-900">1,248</div>
                    <div className="text-xs text-[#25D366] mt-1 font-medium">+14% vs last week</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-sm text-gray-500 mb-1">QR Scans</div>
                    <div className="text-3xl font-bold text-gray-900">412</div>
                    <div className="text-xs text-[#25D366] mt-1 font-medium">+22% vs last week</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="text-sm font-semibold text-gray-700">Top Sources</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-pink-500 mr-2"></div> Instagram</div>
                    <div className="font-medium">45%</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-pink-500 h-2 rounded-full" style={{ width: '45%' }}></div></div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-blue-600 mr-2"></div> Facebook</div>
                    <div className="font-medium">32%</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full" style={{ width: '32%' }}></div></div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-gray-800 mr-2"></div> QR Code (Print)</div>
                    <div className="font-medium">23%</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-gray-800 h-2 rounded-full" style={{ width: '23%' }}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. QR SECTION & 7. CHAT WIDGET SECTION */}
      <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* Ad Unit Above QR Section */}
          <div className="flex justify-center w-full">
            <AdUnit type="section" />
          </div>
          
          {/* QR Code */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 flex justify-center">
              <div className="w-72 h-72 bg-white p-6 rounded-3xl shadow-xl border border-gray-200 flex items-center justify-center relative">
                {/* Mock QR SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-gray-800">
                  <path d="M0 0h30v30H0zM10 10h10v10H10zM70 0h30v30H70zM80 10h10v10H80zM0 70h30v30H0zM10 80h10v10H10zM40 0h20v10H40zM40 20h10v20H40zM60 20h10v10H60zM40 50h30v10H40zM80 40h20v10H80zM90 60h10v20H90zM70 70h10v10H70zM80 90h20v10H80zM40 80h20v20H40z" fill="currentColor" />
                </svg>
                <div className="absolute bg-white p-2 rounded-xl shadow-md border border-gray-100">
                  <svg className="w-10 h-10 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Turn Any WhatsApp Link Into a QR Code</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Bridge the physical and digital world. Download high-resolution QR codes that instantly open a WhatsApp chat when scanned by any smartphone camera.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Business cards', 'Product packaging', 'Restaurant menus', 'Store windows', 'Event posters', 'Product inserts'].map((useCase, i) => (
                  <div key={i} className="flex items-center text-gray-800 font-medium">
                    <svg className="w-5 h-5 text-[#128C7E] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {useCase}
                  </div>
                ))}
              </div>
              
              <Link href="/whatsapp-qr-code-generator" className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors">
                Generate QR Code
              </Link>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Ad Unit Above Chat Widget Section */}
          <div className="flex justify-center w-full">
            <AdUnit type="section" />
          </div>

          {/* Chat Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Add WhatsApp Live Chat to Your Website</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Stop losing website visitors. Generate a lightweight WhatsApp chat widget and paste the generated code into any website builder (WordPress, Shopify, Wix, etc).
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#DCF8C6] flex items-center justify-center mt-1 mr-3">
                    <div className="w-2 h-2 rounded-full bg-[#128C7E]"></div>
                  </div>
                  <span className="text-gray-700">Customizable chat bubble, greetings, and colors</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#DCF8C6] flex items-center justify-center mt-1 mr-3">
                    <div className="w-2 h-2 rounded-full bg-[#128C7E]"></div>
                  </div>
                  <span className="text-gray-700">Zero performance impact on your website load speed</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#DCF8C6] flex items-center justify-center mt-1 mr-3">
                    <div className="w-2 h-2 rounded-full bg-[#128C7E]"></div>
                  </div>
                  <span className="text-gray-700">Supports multiple agents and departments</span>
                </li>
              </ul>
              
              <Link href="/whatsapp-button-generator" className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors">
                Create Chat Widget
              </Link>
            </div>
            <div className="flex justify-center relative h-80 bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 shadow-inner">
              {/* Mock website view */}
              <div className="absolute top-0 w-full h-8 bg-gray-200 border-b border-gray-300 flex items-center px-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
              </div>
              
              {/* Mock Chat Widget Component */}
              <div className="absolute bottom-6 right-6 flex flex-col items-end animate-bounce">
                <div className="bg-white p-4 rounded-2xl shadow-xl mb-4 max-w-[250px] border border-gray-100 relative">
                  <div className="font-bold text-gray-900 text-sm mb-1">Hi there! 👋</div>
                  <div className="text-gray-600 text-xs">How can we help you today?</div>
                  <div className="absolute bottom-[-8px] right-6 w-4 h-4 bg-white border-b border-r border-gray-100 transform rotate-45"></div>
                </div>
                <div className="w-14 h-14 bg-[#25D366] rounded-full shadow-xl flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVERTISEMENT */}
      <section className="w-full bg-white py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <AdUnit type="section" />
        </div>
      </section>

      {/* 8. BUSINESS USE CASES */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">WhatsApp Tools for Every Business</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From ecommerce and restaurants to agencies, local businesses and service providers.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { title: 'Ecommerce', icon: '🛍️', desc: 'Recover abandoned carts and answer pre-sale questions.' },
              { title: 'Restaurants', icon: '🍽️', desc: 'Accept direct orders, reservations, and share menus via QR.' },
              { title: 'Real Estate', icon: '🏠', desc: 'Place QR codes on yard signs to instantly schedule viewings.' },
              { title: 'Agencies', icon: '📈', desc: 'Track ad campaigns directly to WhatsApp conversion events.' },
              { title: 'Local Businesses', icon: '🏪', desc: 'Offer fast customer support without an expensive helpdesk.' },
              { title: 'Service Businesses', icon: '🔧', desc: 'Send automated follow-up messages for appointments.' },
            ].map((industry, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-xl text-center hover:border-[#DCF8C6] hover:bg-[#F7FAF8] transition-colors">
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{industry.title}</h3>
                <p className="text-sm text-gray-600">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOW IT WORKS */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#075E54] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">How Link2WhatsApp Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-white/20"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#128C7E] flex items-center justify-center text-3xl font-bold mb-6 border-4 border-[#075E54] shadow-xl">1</div>
              <h3 className="text-2xl font-bold mb-3">Create</h3>
              <p className="text-[#DCF8C6]">Generate your WhatsApp link, QR code, or chat widget instantly without registration.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#128C7E] flex items-center justify-center text-3xl font-bold mb-6 border-4 border-[#075E54] shadow-xl">2</div>
              <h3 className="text-2xl font-bold mb-3">Share</h3>
              <p className="text-[#DCF8C6]">Place your link on Instagram, TikTok, Facebook, or embed the QR code in your print materials.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white text-[#075E54] flex items-center justify-center text-3xl font-bold mb-6 border-4 border-[#075E54] shadow-xl">3</div>
              <h3 className="text-2xl font-bold mb-3">Track</h3>
              <p className="text-[#DCF8C6]">Sign in to your free dashboard to view analytics, clicks, and geographic data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-6">
            {[
              { 
                q: "Do I need to pay to use the WhatsApp link generator?", 
                a: "No, all core generation tools (links, QR codes, buttons, chat widgets) are 100% free with unlimited usage. We do not place arbitrary limits or require credit cards." 
              },
              { 
                q: "Why do I need an account to track links?", 
                a: "Analytics data (clicks, countries, devices) must be securely stored and associated with an owner for privacy and data compliance. An account ensures only you can view your link's traffic data." 
              },
              { 
                q: "Can I use these links for WhatsApp Business?", 
                a: "Yes! Our generated links work perfectly for both standard WhatsApp and WhatsApp Business numbers. There is no difference in the link format." 
              },
              { 
                q: "Will the QR code expire?", 
                a: "No. The standard QR codes generated on our platform are static and never expire. As long as your phone number remains active on WhatsApp, the QR code will work." 
              },
              {
                q: "How do I format my phone number?",
                a: "Select your country code from the dropdown, then enter your phone number without any leading zeros, spaces, brackets, or dashes. Just the numbers."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-[#F7FAF8] border border-[#E5E7EB] rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="w-full bg-[#E8F8F0] py-24 px-4 sm:px-6 lg:px-8 text-center border-t border-[#DCF8C6]">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to grow your business on WhatsApp?</h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Start generating links, QR codes, and chat widgets right now. No signup required.
        </p>
        <Link 
          href="#top"
          className="bg-[#25D366] text-white px-10 py-5 rounded-lg font-bold text-xl hover:bg-[#128C7E] transition-all shadow-lg transform hover:-translate-y-1 inline-flex items-center"
        >
          Create a WhatsApp Link
          <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
        </Link>
      </section>

    </div>
  );
}
