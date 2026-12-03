import { motion } from 'motion/react';
import { FAQS } from '../data/projects';
import { ARCHITECTURAL_EASE, SECTION_VIEWPORT, SectionReveal } from './ScrollReveal';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-16"
    >
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0097A7] mb-2">
              Project Planning &amp; Technical Answers
            </p>
            <h2
              id="faq-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Common questions on turnkey builds, pricing, and Kochi execution.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Direct specifications on BOQ transparency, Kerala monsoon waterproofing, delivery timelines, and studio consultations.
          </p>
        </motion.div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {FAQS.map((item, idx) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.06, 0.24),
                ease: ARCHITECTURAL_EASE,
              }}
              className="pt-6 border-t border-slate-200 space-y-2.5"
            >
              <dt className="font-display text-lg font-bold text-slate-900 tracking-tight leading-snug">
                <h3>{item.question}</h3>
              </dt>
              <dd className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {item.answer}
              </dd>
            </motion.div>
          ))}
        </dl>
      </SectionReveal>
    </section>
  );
}
