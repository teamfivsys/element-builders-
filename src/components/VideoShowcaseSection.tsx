import { useCallback, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Film, Smartphone } from 'lucide-react';
import { CLIENT_REELS, WALKTHROUGH_VIDEOS } from '../data/projects';
import { ARCHITECTURAL_EASE, BlockReveal, SECTION_VIEWPORT, SectionReveal } from './ScrollReveal';

type MediaFilter = 'All Media' | 'Walkthrough Films' | 'Client & Site Reels';

const MEDIA_FILTERS: { id: MediaFilter; label: string }[] = [
  { id: 'All Media', label: `All Media (${WALKTHROUGH_VIDEOS.length + CLIENT_REELS.length})` },
  { id: 'Walkthrough Films', label: `Walkthrough Films (${WALKTHROUGH_VIDEOS.length})` },
  { id: 'Client & Site Reels', label: `Client & Site Reels (${CLIENT_REELS.length})` },
];

export function VideoShowcaseSection() {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<MediaFilter>('All Media');

  const handleVideoPlay = useCallback((id: string) => {
    setPlayingId(id);
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
  }, []);

  const handleVideoPauseOrEnd = useCallback((id: string) => {
    setPlayingId((current) => (current === id ? null : current));
  }, []);

  const showWalkthroughs = activeFilter === 'All Media' || activeFilter === 'Walkthrough Films';
  const showReels = activeFilter === 'All Media' || activeFilter === 'Client & Site Reels';

  const [featuredVideo, ...galleryVideos] = WALKTHROUGH_VIDEOS;

  return (
    <section
      id="walkthroughs"
      className="py-16 lg:py-24 bg-[#0B2559] text-white border-b border-slate-800 scroll-mt-16"
    >
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Media Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300 mb-2">
              Video Walkthroughs, Site Works &amp; Client Voices
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Tour our finished Kochi homes, live concreting sites, and real homeowner stories.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter videos by format"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-950/60 border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {MEDIA_FILTERS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0B2559]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tier 1: Widescreen Architectural Walkthrough Films */}
        {showWalkthroughs && (
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 tracking-wide">
                <Film className="w-4 h-4" aria-hidden="true" />
                <span>Widescreen Architectural Walkthroughs (16:9)</span>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {WALKTHROUGH_VIDEOS.length} Films
              </span>
            </div>

            {featuredVideo && (
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SECTION_VIEWPORT}
                transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
                className={`mb-8 rounded-xl overflow-hidden border transition-colors duration-200 bg-slate-950/60 ${
                  playingId === featuredVideo.id ? 'border-cyan-400/60' : 'border-white/15'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 bg-black">
                    <div className="relative aspect-video w-full h-full">
                      <video
                        ref={(el) => {
                          videoRefs.current[featuredVideo.id] = el;
                        }}
                        src={featuredVideo.src}
                        poster={featuredVideo.poster}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={() => handleVideoPlay(featuredVideo.id)}
                        onPause={() => handleVideoPauseOrEnd(featuredVideo.id)}
                        onEnded={() => handleVideoPauseOrEnd(featuredVideo.id)}
                        className="w-full h-full object-contain bg-black"
                      >
                        Your browser does not support embedded video playback.
                      </video>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                        <div className="flex items-center gap-2 text-cyan-300 font-medium">
                          <span className="font-mono">{featuredVideo.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{featuredVideo.category}</span>
                        </div>
                        <span className="font-mono text-slate-400 tabular-nums">
                          {featuredVideo.durationLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {featuredVideo.title}
                      </h3>

                      <p className="mt-1.5 text-xs font-medium text-cyan-200/80">
                        {featuredVideo.community}
                      </p>

                      <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                        {featuredVideo.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/10 space-y-2.5">
                      {featuredVideo.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryVideos.map((video, idx) => {
                const isPlaying = playingId === video.id;
                return (
                  <motion.article
                    key={video.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={SECTION_VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.08, 0.24),
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={`rounded-xl overflow-hidden border transition-colors duration-200 bg-slate-950/50 flex flex-col ${
                      isPlaying ? 'border-cyan-400/60' : 'border-white/15 hover:border-white/25'
                    }`}
                  >
                    <div className="relative aspect-video w-full bg-black">
                      <video
                        ref={(el) => {
                          videoRefs.current[video.id] = el;
                        }}
                        src={video.src}
                        poster={video.poster}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={() => handleVideoPlay(video.id)}
                        onPause={() => handleVideoPauseOrEnd(video.id)}
                        onEnded={() => handleVideoPauseOrEnd(video.id)}
                        className="w-full h-full object-contain bg-black"
                      >
                        Your browser does not support embedded video playback.
                      </video>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs mb-2">
                          <div className="flex flex-wrap items-center gap-2 text-cyan-300 font-medium">
                            <span className="font-mono">{video.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{video.category}</span>
                          </div>
                          <span className="font-mono text-slate-400 tabular-nums shrink-0">
                            {video.durationLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                          {video.title}
                        </h3>

                        <p className="mt-1 text-xs font-medium text-cyan-200/80">
                          {video.community}
                        </p>

                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                          {video.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 grid grid-cols-1 gap-2">
                        {video.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs text-slate-200">
                            <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* Tier 2: Portrait 9:16 Client Stories & Live Site Reels */}
        {showReels && (
          <BlockReveal className={showWalkthroughs ? 'mt-16 pt-12 border-t border-white/15' : ''}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 mb-6 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 tracking-wide mb-1.5">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>On-Site Reels &amp; Client Testimonials (9:16)</span>
                </div>
                <p className="text-sm text-slate-300 max-w-2xl">
                  Unfiltered homeowner conversations, plinth beam concreting at Element Nalanda, and family pooja milestones across our active Kochi communities.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                {CLIENT_REELS.length} Reels
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CLIENT_REELS.map((reel, idx) => {
                const isPlaying = playingId === reel.id;
                return (
                  <motion.article
                    key={reel.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={SECTION_VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.07, 0.24),
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={`rounded-xl overflow-hidden border transition-colors duration-200 bg-slate-950/55 flex flex-col ${
                      isPlaying ? 'border-cyan-400/60' : 'border-white/15 hover:border-white/25'
                    }`}
                  >
                    <div className="relative aspect-[9/16] w-full bg-black">
                      <video
                        ref={(el) => {
                          videoRefs.current[reel.id] = el;
                        }}
                        src={reel.src}
                        poster={reel.poster}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={() => handleVideoPlay(reel.id)}
                        onPause={() => handleVideoPauseOrEnd(reel.id)}
                        onEnded={() => handleVideoPauseOrEnd(reel.id)}
                        className="w-full h-full object-cover bg-black"
                      >
                        Your browser does not support embedded video playback.
                      </video>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs mb-2">
                          <div className="flex flex-wrap items-center gap-2 text-cyan-300 font-medium">
                            <span className="font-mono">{reel.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{reel.category}</span>
                          </div>
                          <span className="font-mono text-slate-400 tabular-nums shrink-0">
                            {reel.durationLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-white tracking-tight">
                          {reel.title}
                        </h3>

                        <p className="mt-1 text-xs font-medium text-cyan-200/80">
                          {reel.community}
                        </p>

                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                          {reel.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 space-y-2">
                        {reel.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs text-slate-200">
                            <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </BlockReveal>
        )}
      </SectionReveal>
    </section>
  );
}
