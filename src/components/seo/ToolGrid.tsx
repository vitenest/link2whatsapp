import Link from 'next/link';
import { ArrowRight, BarChart2, Link2, MessageCircle, MousePointerClick, PenLine, QrCode, type LucideIcon } from 'lucide-react';
import { TOOLS } from '@/lib/site';

const ICONS: Record<string, LucideIcon> = {
  '/whatsapp-link-generator': Link2,
  '/whatsapp-qr-code-generator': QrCode,
  '/whatsapp-live-chat-widget': MessageCircle,
  '/whatsapp-button-generator': MousePointerClick,
  '/whatsapp-message-generator': PenLine,
  '/whatsapp-campaign-tracker': BarChart2,
};

export function ToolGrid({ exclude }: { exclude?: string }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {TOOLS.filter((tool) => tool.slug !== exclude).map((tool) => {
        const Icon = ICONS[tool.slug] ?? Link2;
        return (
          <li key={tool.slug}>
            <Link href={tool.slug} className="card group flex h-full flex-col p-6 transition-colors hover:border-brand">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-deep">
                <Icon size={22} />
              </span>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{tool.name}</h3>
              <p className="mb-5 flex-1 text-gray-700">{tool.description}</p>
              <span className="inline-flex items-center gap-1.5 font-bold text-brand-deep">
                {tool.cta}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
