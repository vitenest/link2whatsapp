import { CheckCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/layout/Logo';

/** Shows the message as it will look in the chat, while it is being typed. */
export function ChatPreview({ dial, phone, message }: { dial: string; phone: string; message: string }) {
  return (
    <div aria-hidden="true" className="hidden flex-col bg-[#efeae2] lg:flex">
      <div className="flex items-center gap-3 border-b border-black/5 bg-white px-5 py-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white"><WhatsAppIcon className="h-6 w-6" /></span>
        <span className="min-w-0">
          <span className="block font-semibold text-gray-900">Your business</span>
          <span className="block truncate text-sm tabular-nums text-gray-600">{dial} {phone || '555 123 4567'}</span>
        </span>
      </div>
      <div className="doodle flex flex-1 flex-col justify-end gap-2 overflow-hidden p-5 text-brand-ink">
        <span className="mx-auto mb-auto rounded-lg bg-white/90 px-3 py-1 text-xs font-medium text-gray-600">What your customer sees</span>
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-brand-mist px-3.5 py-2 shadow-sm">
          <p className="line-clamp-6 whitespace-pre-wrap break-words text-[15px] leading-snug text-gray-900">
            {message || "Hello! I'm interested in..."}
          </p>
          <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-gray-600">10:24 <CheckCheck size={15} className="text-[#1b8cc4]" /></span>
        </div>
        <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 shadow-sm">
          <p className="text-[15px] leading-snug text-gray-900">Hi! Thanks for your message. How can we help?</p>
          <span className="mt-0.5 block text-right text-[11px] text-gray-600">10:25</span>
        </div>
      </div>
    </div>
  );
}
