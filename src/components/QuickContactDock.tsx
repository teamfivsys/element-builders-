import { Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  getWhatsAppHref,
} from '../data/projects';
import { WhatsAppIcon } from './WhatsAppIcon';

export function QuickContactDock() {
  return (
    <div
      aria-label="Quick Call and WhatsApp actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 p-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_30px_rgba(11,37,89,0.16)] flex items-center gap-2"
    >
      <a
        href={CONTACT_PHONE_HREF}
        aria-label={`Call Element Builders on ${CONTACT_PHONE_DISPLAY}`}
        title={`Call ${CONTACT_PHONE_DISPLAY}`}
        className="w-11 h-11 rounded-full bg-[#0B2559] hover:bg-[#091d47] text-white inline-flex items-center justify-center transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0097A7]"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

      <a
        href={getWhatsAppHref(
          'Hello Element Builders, I would like to discuss a residential construction project.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Element Builders on WhatsApp (${CONTACT_PHONE_DISPLAY})`}
        title={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
        className="w-11 h-11 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white inline-flex items-center justify-center transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <WhatsAppIcon className="w-5 h-5" />
      </a>
    </div>
  );
}
