import { motion } from 'motion/react';
import { SERVICES } from '../data/projects';
import { ARCHITECTURAL_EASE, SECTION_VIEWPORT, SectionReveal } from './ScrollReveal';

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-slate-200/80 scroll-mt-16">
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
          className="max-w-2xl mb-10"
        >
          <p className="text-sm font-medium text-[#007582] mb-2">
            Capabilities &amp; Execution Scope
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            One team responsible from architectural lines to key handover.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const isPrimaryAnchor = index === 0;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SECTION_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
                className={`p-7 sm:p-8 rounded-xl border flex flex-col justify-between gap-7 transition-colors duration-200 ${
                  service.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                } ${
                  isPrimaryAnchor
                    ? 'bg-[#0B2559] border-[#0B2559] text-white'
                    : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300 text-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums tracking-wider ${
                        isPrimaryAnchor ? 'text-cyan-300' : 'text-[#007582]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px flex-1 max-w-14 ${
                        isPrimaryAnchor ? 'bg-white/20' : 'bg-slate-200'
                      }`}
                    />
                  </div>

                  <h3
                    className={`font-display text-xl sm:text-2xl font-bold tracking-tight mb-3 ${
                      isPrimaryAnchor ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-[60ch] ${
                      isPrimaryAnchor ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t text-xs font-medium ${
                    isPrimaryAnchor
                      ? 'border-white/15 text-cyan-200/90'
                      : 'border-slate-200/80 text-slate-600'
                  }`}
                >
                  {service.specDetail}
                </div>
              </motion.div>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
