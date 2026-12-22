import Link from 'next/link';
import { ArrowRight, BarChart2, Link2, MessageCircle, MousePointerClick, PenLine, QrCode, Send, type LucideIcon } from 'lucide-react';
import { TOOLS } from '@/lib/site';

const ICONS: Record<string, LucideIcon> = {
  '/whatsapp-link-generator': Link2,
  '/whatsapp-qr-code-generator': QrCode,
  '/whatsapp-live-chat-widget': MessageCircle,
  '/whatsapp-button-generator': MousePointerClick,
  '/whatsapp-message-generator': PenLine,
  '/whatsapp-without-saving-number': Send,
  '/whatsapp-campaign-tracker': BarChart2,
};

const LOOKS = {
  green: { card: 'bg-brand text-brand-ink', text: 'text-brand-ink' },
  mist: { card: 'bg-brand-mist text-brand-ink', text: 'text-brand-ink/85' },
  plain: { card: 'border border-gray-200 bg-white text-gray-900', text: 'text-gray-700' },
};

/** `lead` leaves out the link generator and makes the first two cards large. */
export function ToolGrid({ lead = false }: { lead?: boolean }) {
  const tools = lead ? TOOLS.filter((tool) => tool.slug !== '/whatsapp-link-generator') : TOOLS;
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {tools.map((tool, i) => {
        const Icon = ICONS[tool.slug] ?? Link2;
        const large = lead && i < 2;
        // Rows of four; the full list of seven ends with a row of three.
        const span = large ? 'lg:col-span-6' : lead || i < 4 ? 'lg:col-span-3' : 'lg:col-span-4';
        const alone = tools.length % 2 === 1 && i === tools.length - 1; // Last card in the two-column layout.
        const look = large ? LOOKS[i === 0 ? 'green' : 'mist'] : LOOKS.plain;
        return (
          <li key={tool.slug} className={`${span} ${alone ? 'sm:col-span-2' : ''}`}>
            <Link
              href={tool.slug}
              className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(5,46,38,0.45)] md:p-7 ${look.card} ${large ? 'lg:min-h-72' : ''}`}
            >
              {large ? (
                <Icon aria-hidden="true" strokeWidth={1.25} className="absolute -bottom-10 -right-8 h-52 w-52 opacity-25 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-translate-y-2 max-lg:hidden" />
              ) : null}
              <Icon aria-hidden="true" size={28} strokeWidth={1.75} className={`mb-6 ${large ? '' : 'text-brand-deep'}`} />
              <h3 className={`mb-2 font-bold tracking-tight ${large ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>{tool.name}</h3>
              <p className={`mb-6 max-w-sm flex-1 ${look.text}`}>{tool.description}</p>
              <span className={`relative inline-flex items-center gap-1.5 font-semibold ${large ? '' : 'text-brand-deep'}`}>
                {tool.cta}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
