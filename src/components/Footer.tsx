import {
  BRAND_LOGO,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  getWhatsAppHref,
} from '../data/projects';
import { SectionReveal } from './ScrollReveal';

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
              className="w-10 h-10 rounded-full object-cover bg-white p-0.5"
            />
            <div>
              <div className="font-display text-lg font-bold text-white tracking-tight">
                Element Builders
              </div>
              <p className="text-xs text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Kakkanad · Infopark · Aluva</span>
                <span aria-hidden="true">·</span>
                <a href={CONTACT_PHONE_HREF} className="font-mono hover:text-white tabular-nums">
                  Call {CONTACT_PHONE_DISPLAY}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:text-white font-medium"
                >
                  WhatsApp
                </a>
              </p>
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
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Element Builders. All rights reserved.</p>
          <p>15+ Years in Kochi · Custom Residences · Gated Villa Enclaves</p>
        </div>
      </SectionReveal>
    </footer>
  );
}
