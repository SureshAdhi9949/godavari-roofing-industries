import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Film, ArrowUpRight, ExternalLink } from 'lucide-react';
import { VIDEOS } from '../data/roofingData';

interface VideoShowcaseProps {
  onOpenQuote: (defaultProduct?: string) => void;
}

export function VideoShowcase({ onOpenQuote }: VideoShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeVideo = VIDEOS[activeIndex];
  const activeFrame = activeVideo.frames[frameIdx] || activeVideo.frames[0];

  useEffect(() => {
    setFrameIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % activeVideo.frames.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPlaying, activeVideo.frames.length]);

  return (
    <section id="intro-video" className="relative py-20 sm:py-28 bg-[#070B12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#E87A14] uppercase font-semibold">
              CINEMATIC REEL SHOWCASE
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
              Godavari Roofing <span className="text-[#E87A14]">In Action</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Explore our live-action engineering reels covering JSW sheet manufacturing, aerial
            installation, and heavy C/Z purlin truss erection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main 60fps Cinema Motion Reel Player */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#0D1522] border border-white/10 shadow-2xl relative group flex flex-col">
            <div className="relative aspect-video bg-[#05080F] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${activeVideo.id}-${frameIdx}`}
                  src={activeFrame.image}
                  alt={activeFrame.caption}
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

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
                    <span className="font-mono text-[9px] sm:text-[10px] text-[#E87A14] uppercase block">
                      SCENE 0{frameIdx + 1} / 0{activeVideo.frames.length}
                    </span>
                    <span className="text-[11px] sm:text-sm font-semibold text-white line-clamp-1 sm:line-clamp-none">
                      {activeFrame.caption}
                    </span>
                  </div>

                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#E87A14] hover:bg-amber-500 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 shrink-0"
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
                      className="h-1.5 rounded-full bg-white/20 overflow-hidden"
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

            <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-[#0D1522]">
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">{activeVideo.description}</p>
              </div>
              <button
                onClick={() => onOpenQuote('PEB Shed & Structural Steel')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E87A14] hover:bg-amber-500 text-white text-xs font-bold transition-all shrink-0"
              >
                Get Similar Project Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Playlist Selector */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300 uppercase">
                <Film className="w-4 h-4 text-[#E87A14]" />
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
                      ? 'bg-[#0F1B2E] border-[#E87A14]/60 shadow-[0_10px_30px_rgba(232,122,20,0.15)]'
                      : 'bg-[#0D1522]/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      selected
                        ? 'bg-[#E87A14] text-white'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                    }`}
                  >
                    {selected ? <Play className="w-4 h-4 fill-current" /> : `0${idx + 1}`}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] text-[#E87A14] uppercase">
                        {vid.tag}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="font-mono text-[10px] text-slate-400">{vid.duration}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-white leading-snug">
                      {vid.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{vid.description}</p>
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
