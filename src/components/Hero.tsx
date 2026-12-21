import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ARCHITECTURAL_EASE, SECTION_VIEWPORT } from './ScrollReveal';

interface HeroProps {
  onRequestEstimate: () => void;
}

const HERO_ELEVATION_VIDEO = '/assets/hero-wireframe-loop.mp4';
const HERO_POSTER = '/assets/hero-poster.jpg';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CREDIBILITY_METRICS = [
  {
    value: '15+ Yrs',
    label: 'Building in Kochi',
    detail: 'Kakkanad, Infopark & Aluva communities',
  },
  {
    value: '100%',
    label: 'Turnkey Execution',
    detail: 'Architectural design, permits & build',
  },
  {
    value: 'Fixed',
    label: 'Milestone Billing',
    detail: 'Itemized BOQ contracts with zero drift',
  },
  {
    value: '5-Year',
    label: 'Structural Warranty',
    detail: 'RCC framework & roof waterproofing',
  },
];

export function Hero({ onRequestEstimate }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const filmY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const ensurePlaying = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (prefersReducedMotion()) {
      videoEl.pause();
      return;
    }

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.setAttribute('muted', '');
    videoEl.setAttribute('loop', '');
    videoEl.setAttribute('playsinline', '');

    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  }, []);

  const setVideoNode = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      if (node) {
        node.defaultMuted = true;
        node.muted = true;
        node.loop = true;
        node.playsInline = true;
        node.setAttribute('muted', '');
        node.setAttribute('loop', '');
        node.setAttribute('playsinline', '');
        if (!prefersReducedMotion()) {
          node.play().catch(() => {});
        }
      }
    },
    []
  );

  useEffect(() => {
    ensurePlaying();

    const sectionEl = sectionRef.current;
    const observedVideo = videoRef.current;
    let observer: IntersectionObserver | null = null;
    if (sectionEl && observedVideo && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              ensurePlaying();
            } else {
              observedVideo.pause();
            }
          }
        },
        { threshold: 0.08 },
      );
      observer.observe(sectionEl);
    }

    const unlockOnGesture = () => {
      ensurePlaying();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer?.disconnect();
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [ensurePlaying]);

  const handleVideoEnded = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = 0;
    videoEl.play().catch(() => {});
  };

  return (
    <section ref={sectionRef} id="top" className="bg-white border-b border-slate-200/80">
      {/* Full-Bleed Architectural Elevation Video Starting Area */}
      <div className="relative overflow-hidden bg-slate-900 min-h-[76svh] sm:min-h-[620px] lg:min-h-[680px] flex items-end lg:items-center">
        {/* Background Elevation Video */}
        <motion.div
          aria-hidden="true"
          style={{ y: filmY }}
          className="absolute inset-0 z-0 scale-[1.07] pointer-events-none"
        >
          <video
            ref={setVideoNode}
            src={HERO_ELEVATION_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={ensurePlaying}
            onLoadedData={ensurePlaying}
            onCanPlay={() => {
              setVideoReady(true);
              ensurePlaying();
            }}
            onEnded={handleVideoEnded}
            aria-hidden="true"
            className={`w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </motion.div>

        {/* Measured Contrast Scrim — preserves open elevation video while guaranteeing legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-r from-[#04112B]/80 via-[#04112B]/35 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-[#04112B]/85 via-[#04112B]/25 to-[#04112B]/20 pointer-events-none"
        />

        {/* Foreground Typography Directly Over Video (No Box) */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-24 sm:py-16 lg:py-24">
          <motion.div style={{ y: copyY }} className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: ARCHITECTURAL_EASE }}
              className="text-xs sm:text-sm font-semibold text-cyan-300 tracking-wide mb-3 [text-shadow:0_2px_12px_rgba(4,13,33,0.75)]"
            >
              Kochi Residential Architecture &amp; Turnkey Construction
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06] mb-4 [text-shadow:0_4px_24px_rgba(4,13,33,0.65)]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
            >
              Custom homes built with structural clarity and lasting craft.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: ARCHITECTURAL_EASE }}
              className="text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl mb-8 [text-shadow:0_2px_14px_rgba(4,13,33,0.75)]"
            >
              15+ years designing and building independent residences and gated villa enclaves across Kakkanad, Infopark, and Aluva under one accountable contract.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: ARCHITECTURAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-5"
            >
              <button
                type="button"
                onClick={onRequestEstimate}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0B2559] bg-white hover:bg-slate-100 rounded-lg shadow-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <span>Request Project Estimate</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#walkthroughs"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-semibold text-white hover:text-cyan-300 transition-colors duration-150 whitespace-nowrap shrink-0 [text-shadow:0_2px_12px_rgba(4,13,33,0.75)]"
              >
                <span>Watch Walkthroughs</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: ARCHITECTURAL_EASE }}
              className="mt-8 pt-5 border-t border-white/20 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-200 [text-shadow:0_1px_8px_rgba(4,13,33,0.75)]">
              <span>Element Signature</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Element Paradise</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Element Nalanda</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Element Meadows</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Element Iris</span>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Full-Width 4-Column Architectural Credibility Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SECTION_VIEWPORT}
        transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
        className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-slate-200/80">
          {CREDIBILITY_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: ARCHITECTURAL_EASE,
              }}
              className={`space-y-1.5 ${
                idx === 0 ? 'lg:pr-8' : idx === CREDIBILITY_METRICS.length - 1 ? 'lg:pl-8' : 'lg:px-8'
              } pr-4`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B2559] tabular-nums tracking-tight">
                  {item.value}
                </div>
                <span className="font-mono text-[11px] font-medium text-slate-600 tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {item.label}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
