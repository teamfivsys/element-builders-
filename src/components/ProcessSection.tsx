import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { FOUNDER_PROFILE, PROCESS_STAGES } from '../data/projects';
import { ResilientImage } from './ResilientImage';
import { ARCHITECTURAL_EASE, BlockReveal, ImageSettle, SECTION_VIEWPORT, SectionReveal } from './ScrollReveal';

export function ProcessSection() {
  const stagesRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stagesRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section id="process" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-16">
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#007582] mb-2">
              On-Site Process &amp; Accountability
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              From Bhoomi Pooja to key handover, documented at every milestone.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Real moments from our project sites and studio—combining traditional site ceremonies, disciplined stone masonry, and direct leadership accountability.
          </p>
        </motion.div>

        {/* 4-Stage Real Photography Grid */}
        <div ref={stagesRef}>
          <div aria-hidden="true" className="mb-8">
            <div className="h-[3px] rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full w-full bg-[#007582] origin-left"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] tracking-wide text-slate-400 tabular-nums">
              {PROCESS_STAGES.map((stage) => (
                <span key={stage.step}>{stage.step}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STAGES.map((stage, index) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: ARCHITECTURAL_EASE,
              }}
              className="group bg-white border border-slate-200 hover:border-slate-300 transition-colors duration-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden">
                <ImageSettle delay={index * 0.08} className="w-full h-full">
                  <ResilientImage
                    src={stage.image}
                    alt={stage.imageAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </ImageSettle>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-mono text-xs font-medium text-[#007582] mb-1">
                    {stage.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {stage.deliverable}
                </div>
              </div>
            </motion.article>
          ))}
          </div>
        </div>

        {/* Managing Partner Leadership Feature */}
        <BlockReveal delay={0.06} className="mt-10 pt-10 border-t border-slate-200">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 p-5 sm:p-6 lg:p-7 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-slate-200/80 flex items-center justify-center">
              <div className="w-full max-w-[340px] lg:max-w-none aspect-square lg:aspect-auto lg:h-full lg:min-h-[320px] p-1.5 bg-white border border-slate-300 rounded-xl shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
                <div className="w-full h-full rounded-lg overflow-hidden border border-slate-200/80 bg-slate-100">
                  <ResilientImage
                    src={FOUNDER_PROFILE.image}
                    alt={FOUNDER_PROFILE.imageAlt}
                    fallbackLabel={FOUNDER_PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-sm font-medium text-[#007582]">
                    {FOUNDER_PROFILE.role}
                  </p>
                  <h3
                    className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {FOUNDER_PROFILE.name}
                  </h3>
                </div>

                <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal max-w-[65ch]">
                  &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </blockquote>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[65ch]">
                  {FOUNDER_PROFILE.bio}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                {FOUNDER_PROFILE.credentials.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BlockReveal>

        {/* Adjacent Client & Engineering Proof */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <BlockReveal
            delay={0.04}
            className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal">
              &ldquo;Element Builders handled our entire 2,650 sq. ft. home from the first site pooja through granite steps, teakwood joinery, and final handover. Every material change was discussed up front in their office with clear billing—we moved in on schedule without unexpected cost escalations.&rdquo;
            </blockquote>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-sm">
              <div>
                <div className="font-semibold text-slate-900">Rajesh &amp; Meera Nair</div>
                <div className="text-xs text-slate-500">Homeowners · Contemporary Courtyard Residence</div>
              </div>
              <div className="font-mono text-xs text-slate-500 tabular-nums">
                2,650 sq. ft. · Delivered in 11 months
              </div>
            </div>
          </BlockReveal>

          <BlockReveal
            delay={0.14}
            className="bg-[#0B2559] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="text-xs font-medium text-cyan-300 mb-2">
                Site Engineering Standard
              </p>
              <h3 className="font-display text-xl font-bold tracking-tight mb-3">
                Built for tropical monsoons and red laterite soil.
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                We depth-test every footing, apply multi-coat terrace ponding waterproofing, and detail overhanging eaves to protect exterior plaster for decades.
              </p>
            </div>
            <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-slate-200 tabular-nums">
              <span>Anti-Termite Pre-Treatment</span>
              <span className="font-mono text-cyan-300">IS-6313 Spec</span>
            </div>
          </BlockReveal>
        </div>
      </SectionReveal>
    </section>
  );
}
