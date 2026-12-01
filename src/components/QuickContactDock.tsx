import { MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_PHONE_HREF,
  getWhatsAppHref,
} from '../data/projects';

export function QuickContactDock() {
  return (
    <div
      aria-label="Quick Call and WhatsApp actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 p-1 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_30px_rgba(11,37,89,0.16)] flex items-center gap-1"
    >
      <a
        href={CONTACT_PHONE_HREF}
        aria-label="Call Element Builders on 9846098472"
        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#0B2559] hover:bg-[#091d47] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0097A7]"
      >
        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={getWhatsAppHref(
          'Hello Element Builders, I would like to discuss a residential construction project.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Element Builders on WhatsApp 9846098472"
        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
