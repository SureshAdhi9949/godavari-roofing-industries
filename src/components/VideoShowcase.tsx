import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Play, Pause, Film, ArrowUpRight, ExternalLink } from 'lucide-react';
import { VIDEOS } from '../data/roofingData';

interface VideoShowcaseProps {
  onOpenQuote: (defaultProduct?: string) => void;
}

export function VideoShowcase({ onOpenQuote }: VideoShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef);

  const activeVideo = VIDEOS[activeIndex];
  const activeFrame = activeVideo.frames[frameIdx] || activeVideo.frames[0];

  useEffect(() => {
    setFrameIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isPlaying || !isInView) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % activeVideo.frames.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPlaying, isInView, activeVideo.frames.length]);

  return (
    <section
      ref={sectionRef}
      id="intro-video"
      className="relative py-14 sm:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
              SITE REELS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
              Godavari Roofing <span className="text-[#D96B12]">In Action</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Live reels of JSW sheet forming, roof installation, and PEB truss erection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main 60fps Cinema Motion Reel Player */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#FAF7F2] border border-stone-200 shadow-lg relative group flex flex-col">
            <div className="relative aspect-video bg-slate-900 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${activeVideo.id}-${frameIdx}`}
                  src={activeFrame.image}
                  alt={activeFrame.caption}
                  loading="lazy"
                  decoding="async"
                  initial={{ scale: 1.02, opacity: 0.4 }}
                  animate={
                    isPlaying
                      ? { scale: 1.12, opacity: 1 }
                      : { scale: 1.04, opacity: 1 }
                  }
                  exit={{ opacity: 0.3 }}
                  transition={{
                    scale: { duration: 3.6, ease: 'linear' },
                    opacity: { duration: 0.5 },
                  }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Cinema Vignette & Telemetry HUD */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />

              <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? 'bg-red-500 animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white font-semibold truncate max-w-[170px] sm:max-w-none">
                    {activeVideo.camCode}
                  </span>
                </div>

                <a
                  href={activeVideo.youtubeQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-[#E87A14] backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white transition-colors"
                >
                  Watch Demos on YouTube
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Bottom Caption & Interactive Timeline */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 space-y-2 sm:space-y-3">
                <div className="flex items-end justify-between gap-2.5 sm:gap-4">
                  <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 min-w-0">
                    <span className="font-mono text-[9px] sm:text-[10px] text-[#FF9E3D] uppercase block">
                      SCENE 0{frameIdx + 1} / 0{activeVideo.frames.length}
                    </span>
                    <span className="text-[11px] sm:text-sm font-semibold text-white line-clamp-1 sm:line-clamp-none">
                      {activeFrame.caption}
                    </span>
                  </div>

                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#E87A14] hover:bg-[#D96B12] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 shrink-0"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>

                {/* Scene Progress Bars */}
                <div className="grid grid-cols-3 gap-2">
                  {activeVideo.frames.map((frame, idx) => (
                    <button
                      key={frame.caption}
                      onClick={() => setFrameIdx(idx)}
                      aria-label={`Jump to scene ${idx + 1}`}
                      className="h-1.5 rounded-full bg-white/25 overflow-hidden"
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          idx === frameIdx
                            ? 'w-full bg-[#E87A14]'
                            : idx < frameIdx
                            ? 'w-full bg-emerald-400'
                            : 'w-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-[#FAF7F2]">
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                  {activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeVideo.description}</p>
              </div>
              <button
                onClick={() => onOpenQuote('PEB Shed & Structural Steel')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E87A14] hover:bg-[#D96B12] text-white text-xs font-bold shadow-md shadow-orange-900/15 transition-all shrink-0"
              >
                Get Similar Project Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Playlist Selector */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-700 uppercase font-medium">
                <Film className="w-4 h-4 text-[#D96B12]" />
                Site Reel Playlist
              </span>
              <span className="font-mono text-xs text-slate-500">03 Reels</span>
            </div>

            {VIDEOS.map((vid, idx) => {
              const selected = idx === activeIndex;
              return (
                <motion.button
                  key={vid.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex-1 text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-start gap-4 ${
                    selected
                      ? 'bg-[#FAF7F2] border-[#E87A14]/60 shadow-[0_10px_28px_rgba(217,107,18,0.10)]'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      selected
                        ? 'bg-[#E87A14] text-white'
                        : 'bg-[#FAF7F2] text-slate-600 border border-stone-200'
                    }`}
                  >
                    {selected ? <Play className="w-4 h-4 fill-current" /> : `0${idx + 1}`}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] text-[#C85D09] uppercase font-semibold">
                        {vid.tag}
                      </span>
                      <span className="text-stone-300">•</span>
                      <span className="font-mono text-[10px] text-slate-500">{vid.duration}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 leading-snug">
                      {vid.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{vid.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
