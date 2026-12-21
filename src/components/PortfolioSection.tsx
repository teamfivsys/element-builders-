import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Phone, X } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PROJECTS,
  getWhatsAppHref,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { ResilientImage } from './ResilientImage';
import { ARCHITECTURAL_EASE, ImageSettle, SECTION_VIEWPORT, SectionReveal } from './ScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PortfolioSectionProps {
  onSelectProjectForInquiry: (projectTitle: string, areaSqFt: number) => void;
}

type FilterOption = 'All Works' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Works',
  'Completed Homes',
  'Gated Enclaves',
  'Concept Elevations',
];

export function PortfolioSection({ onSelectProjectForInquiry }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Works');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All Works'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Segmented Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#007582] mb-2">
              Selected Works &amp; Villa Elevations
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Built residences, gated communities, and plot-ready concepts.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by stage"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0B2559] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isHeroSpan =
              activeFilter === 'All Works' && Boolean(project.featured);
            const displayIndex = String(index + 1).padStart(2, '0');
            return (
              <motion.article
                key={`${activeFilter}-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SECTION_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: ARCHITECTURAL_EASE,
                }}
                className={`group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 hover:border-slate-300 ${
                  isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0B2559]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-slate-100 ${
                      isHeroSpan ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ImageSettle delay={Math.min(index * 0.06, 0.24)} className="w-full h-full">
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </ImageSettle>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2 tabular-nums">
                        <span className="font-mono text-slate-600">{displayIndex}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#007582]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.areaSqFt.toLocaleString()} sq. ft.</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.bedrooms}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight group-hover:text-[#0B2559] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-700">
                      <span className="text-slate-600">{project.status}</span>
                      <span className="inline-flex items-center gap-1 text-[#0B2559] group-hover:text-[#007582] transition-colors whitespace-nowrap shrink-0">
                        <span>View Specifications</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </SectionReveal>

      {/* Project Specification Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#007582]">
                  {selectedProject.category} · {selectedProject.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                <ResilientImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Specification Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200">
                <div>
                  <div className="text-xs text-slate-500">Built-up Area</div>
                  <div className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                    {selectedProject.areaSqFt.toLocaleString()} sq. ft.
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Configuration</div>
                  <div className="font-mono text-base font-semibold text-slate-900 mt-0.5">
                    {selectedProject.bedrooms}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Plot Profile</div>
                  <div className="text-base font-semibold text-slate-900 mt-0.5">
                    {selectedProject.plotType}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Est. Duration</div>
                  <div className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                    {selectedProject.durationMonths} Months
                  </div>
                </div>
              </div>

              <p className="text-base text-slate-700 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Material &amp; Finish Schedule
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.materials.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-[#007582] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Architectural Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-[#0B2559] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Floor plans and structural dimensions can be adapted to match your plot setbacks.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={CONTACT_PHONE_HREF}
                    aria-label={`Call Element Builders on ${CONTACT_PHONE_DISPLAY}`}
                    title={`Call ${CONTACT_PHONE_DISPLAY}`}
                    className="w-11 h-11 rounded-full bg-[#0B2559] hover:bg-[#091d47] text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0097A7]"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href={getWhatsAppHref(
                      `Hello Element Builders, I'm interested in the ${selectedProject.title} (${selectedProject.areaSqFt.toLocaleString()} sq. ft.) plan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask about ${selectedProject.title} on WhatsApp`}
                    title={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
                    className="w-11 h-11 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const project = selectedProject;
                      setSelectedProject(null);
                      onSelectProjectForInquiry(project.title, project.areaSqFt);
                    }}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire About This Design
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
