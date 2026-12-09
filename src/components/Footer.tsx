import { Phone } from 'lucide-react';
import {
  BRAND_LOGO,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  FACEBOOK_URL,
  getWhatsAppHref,
  INSTAGRAM_URL,
} from '../data/projects';
import { SectionReveal } from './ScrollReveal';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2559] text-slate-200 border-t border-slate-800">
      <SectionReveal
        y={20}
        duration={0.6}
        className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_LOGO}
              alt="Element Builders"
              width={40}
              height={40}
              decoding="async"
              className="w-10 h-10 rounded-full object-cover bg-white p-0.5"
            />
            <div>
              <div className="font-display text-lg font-bold text-white tracking-tight">
                Element Builders
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span>Kakkanad · Infopark · Aluva · {CONTACT_PHONE_DISPLAY}</span>
                <div className="inline-flex items-center gap-2">
                  <a
                    href={CONTACT_PHONE_HREF}
                    aria-label={`Call Element Builders on ${CONTACT_PHONE_DISPLAY}`}
                    title={`Call ${CONTACT_PHONE_DISPLAY}`}
                    className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={getWhatsAppHref(
                      'Hello Element Builders, I would like to discuss a construction project.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat with Element Builders on WhatsApp (${CONTACT_PHONE_DISPLAY})`}
                    title={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
                    className="w-10 h-10 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white inline-flex items-center justify-center transition-colors shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Element Builders on Instagram"
                    title="Instagram (@element_builders01)"
                    className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Element Builders on Facebook"
                    title="Facebook (Element Builders)"
                    className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <a href="#projects" className="hover:text-white transition-colors whitespace-nowrap">
              Projects
            </a>
            <a href="#walkthroughs" className="hover:text-white transition-colors whitespace-nowrap">
              Walkthroughs
            </a>
            <a href="#services" className="hover:text-white transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#process" className="hover:text-white transition-colors whitespace-nowrap">
              Process
            </a>
            <a href="#faq" className="hover:text-white transition-colors whitespace-nowrap">
              FAQ
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Element Builders. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>15+ Years in Kochi · Custom Residences · Gated Villa Enclaves</span>
            <span aria-hidden="true">·</span>
            <span>
              Listed on{' '}
              <a
                href="https://kdial.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white underline underline-offset-2 transition-colors"
              >
                kdial.in
              </a>
            </span>
          </p>
        </div>
      </SectionReveal>
    </footer>
  );
}
