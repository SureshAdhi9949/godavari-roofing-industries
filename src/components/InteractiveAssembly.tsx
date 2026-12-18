import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Maximize2,
  Minimize2,
  Sparkles,
  CheckCircle2,
  Film,
} from 'lucide-react';
import { INSTALLATION_STEPS } from '../data/roofingData';

interface InteractiveAssemblyProps {
  selectedHeroColor: { name: string; hex: string };
  onOpenQuote: (defaultProduct?: string) => void;
}

const STEP_DURATION = 3.5;
const CROSSFADE_DURATION = 0.85;
const TOTAL_STEPS = INSTALLATION_STEPS.length;
const TOTAL_DURATION = STEP_DURATION * TOTAL_STEPS;

const RAIN_DROPS = [12, 24, 38, 52, 66, 78, 90];

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function InteractiveAssembly({
  selectedHeroColor,
  onOpenQuote,
}: InteractiveAssemblyProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(false);
  const playheadRef = useRef(0);
  const activeStepRef = useRef(1);
  const lastSecRef = useRef(-1);
  const lastFrameRef = useRef<number | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const frameImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const scrubberFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const isScrubbingRef = useRef(false);

  const syncDomToPlayhead = useCallback((t: number) => {
    const currentIdx = Math.min(TOTAL_STEPS - 1, Math.floor(t / STEP_DURATION));
    const nextIdx = (currentIdx + 1) % TOTAL_STEPS;
    const timeInStep = t - currentIdx * STEP_DURATION;
    const fadeStart = STEP_DURATION - CROSSFADE_DURATION;
    const rawBlend = timeInStep > fadeStart ? (timeInStep - fadeStart) / CROSSFADE_DURATION : 0;
    const smoothBlend = rawBlend * rawBlend * (3 - 2 * rawBlend);

    // Update stacked frames directly without React re-renders
    for (let i = 0; i < TOTAL_STEPS; i++) {
      const img = frameImgRefs.current[i];
      if (!img) continue;
      if (i === nextIdx) {
        img.style.opacity = String(smoothBlend);
        img.style.zIndex = '2';
      } else if (i === currentIdx) {
        img.style.opacity = '1';
        img.style.zIndex = '1';
      } else {
        img.style.opacity = '0';
        img.style.zIndex = '0';
      }
    }

    // Smooth continuous drone camera motion
    if (cameraRef.current) {
      const loopAngle = (t / TOTAL_DURATION) * Math.PI * 2;
      const camScale = 1.05 + 0.032 * Math.sin(loopAngle);
      const camPanX = 0.85 * Math.cos(loopAngle);
      const camPanY = 0.45 * Math.sin(loopAngle);
      cameraRef.current.style.transform = `scale(${camScale.toFixed(4)}) translate3d(${camPanX.toFixed(3)}%, ${camPanY.toFixed(3)}%, 0)`;
    }

    // Scrubber progress bars
    for (let i = 0; i < TOTAL_STEPS; i++) {
      const bar = scrubberFillRefs.current[i];
      if (!bar) continue;
      if (i < currentIdx) bar.style.width = '100%';
      else if (i === currentIdx) bar.style.width = `${(timeInStep / STEP_DURATION) * 100}%`;
      else bar.style.width = '0%';
    }

    // Timecode string update only once per whole second
    const wholeSec = Math.floor(t);
    if (wholeSec !== lastSecRef.current && timecodeRef.current) {
      lastSecRef.current = wholeSec;
      timecodeRef.current.textContent = `${formatTime(t)} / ${formatTime(TOTAL_DURATION)}`;
    }

    // React state updates ONLY on step boundary (~once every 3.5s)
    const stepNum = currentIdx + 1;
    if (stepNum !== activeStepRef.current) {
      activeStepRef.current = stepNum;
      setActiveStep(stepNum);
    }
  }, []);

  // Only tick RAF loop when visible on screen and playing
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          lastFrameRef.current = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    syncDomToPlayhead(playheadRef.current);
  }, [syncDomToPlayhead]);

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (isInViewRef.current && lastFrameRef.current !== null && !isScrubbingRef.current) {
        const dt = Math.min((now - lastFrameRef.current) / 1000, 0.1);
        const next = (playheadRef.current + dt * speed) % TOTAL_DURATION;
        playheadRef.current = next;
        syncDomToPlayhead(next);
      }
      lastFrameRef.current = isInViewRef.current ? now : null;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, syncDomToPlayhead]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const jumpToStep = useCallback(
    (stepNumber: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_STEPS, stepNumber));
      const targetTime = (clamped - 1) * STEP_DURATION;
      playheadRef.current = targetTime;
      syncDomToPlayhead(targetTime);
    },
    [syncDomToPlayhead]
  );

  const scrubToClientX = useCallback(
    (clientX: number) => {
      if (!scrubberRef.current) return;
      const rect = scrubberRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(0.998, (clientX - rect.left) / rect.width));
      const targetTime = pct * TOTAL_DURATION;
      playheadRef.current = targetTime;
      syncDomToPlayhead(targetTime);
    },
    [syncDomToPlayhead]
  );

  const toggleFullscreen = async () => {
    if (!playerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await playerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser policy
    }
  };

  const currentIdx = activeStep - 1;
  const current = INSTALLATION_STEPS[currentIdx];

  const cycleSpeed = () => {
    setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1));
  };

  return (
    <section
      ref={sectionRef}
      id="assembly"
      className="relative py-14 sm:py-20 bg-[#FAF7F2] overflow-hidden"
    >
      <div className="absolute inset-0 blueprint-grid opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
              7-STEP INSTALLATION BUILDER
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
              Watch Your Roof <span className="text-[#D96B12]">Come to Life</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-xs font-mono uppercase tracking-wider text-slate-800 shadow-sm transition-all"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D96B12]" />
                  Time-Lapse: ON
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-600" />
                  Time-Lapse: PAUSED
                </>
              )}
            </button>
            <button
              onClick={() => jumpToStep(activeStep <= 1 ? TOTAL_STEPS : activeStep - 1)}
              aria-label="Previous Step"
              className="p-2.5 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-slate-800 shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => jumpToStep(activeStep >= TOTAL_STEPS ? 1 : activeStep + 1)}
              aria-label="Next Step"
              className="p-2.5 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-slate-800 shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 7-Step Interactive Chapter Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {INSTALLATION_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              const isDone = item.step < activeStep;

              return (
                <button
                  key={item.step}
                  onClick={() => jumpToStep(item.step)}
                  className={`w-full text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-white border-[#E87A14]/60 shadow-[0_12px_32px_rgba(217,107,18,0.10)]'
                      : 'bg-white/75 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#E87A14] text-white'
                        : isDone
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#F4EFE6] text-slate-500 border border-stone-200'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : `0${item.step}`}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display font-bold text-sm sm:text-base leading-snug ${
                          isActive ? 'text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="font-mono text-[10px] text-[#C85D09] font-semibold shrink-0">
                          PLAYING
                        </span>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed overflow-hidden"
                        >
                          {item.desc}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Cinema Time-Lapse Video Player */}
          <div className="lg:col-span-7 flex flex-col rounded-3xl bg-white border border-stone-200/90 p-4 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)] relative overflow-hidden">
            {/* Phase Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#C85D09] uppercase font-semibold inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 mt-0.5">
                  Step {activeStep} of {TOTAL_STEPS} — {current.title}
                </h3>
              </div>
              <span className="font-mono text-[11px] px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                {current.precision}
              </span>
            </div>

            {/* 16:9 Cinema Time-Lapse Video Viewport */}
            <div
              ref={playerRef}
              className={`relative aspect-video w-full bg-slate-950 overflow-hidden shadow-inner group select-none ${
                isFullscreen ? 'rounded-none' : 'rounded-2xl'
              }`}
            >
              {/* Stacked Stage Frames with GPU Cross-Dissolve & Continuous Drone Glide */}
              <div
                ref={cameraRef}
                onClick={() => setIsPlaying((p) => !p)}
                className="absolute inset-0 cursor-pointer will-change-transform"
              >
                {INSTALLATION_STEPS.map((step, idx) => (
                  <img
                    key={step.step}
                    ref={(el) => {
                      frameImgRefs.current[idx] = el;
                    }}
                    src={step.image}
                    alt={step.title}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    style={{ opacity: idx === 0 ? 1 : 0, zIndex: idx === 0 ? 1 : 0 }}
                  />
                ))}
              </div>

              {/* Phase-Specific CSS Motion Effects */}
              {currentIdx === 0 && (
                <div
                  aria-hidden="true"
                  className="animate-laser-scan pointer-events-none absolute left-[24%] right-[24%] top-0 h-[2px] z-10 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                />
              )}

              {currentIdx === 1 && (
                <div
                  aria-hidden="true"
                  className="animate-solar-sweep pointer-events-none absolute inset-y-0 w-24 z-10 bg-gradient-to-r from-transparent via-sky-300/25 to-transparent"
                />
              )}

              {currentIdx === 6 && (
                <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                  {RAIN_DROPS.map((leftPct, i) => (
                    <div
                      key={leftPct}
                      className="animate-rain-fall absolute top-0 w-[1.5px] h-12 bg-gradient-to-b from-transparent via-sky-100/75 to-transparent"
                      style={{ left: `${leftPct}%`, animationDelay: `${i * 0.11}s` }}
                    />
                  ))}
                </div>
              )}

              {/* Subtle Cinema Vignette */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

              {/* Top Camera Telemetry Overlay */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? 'bg-red-500 animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white font-semibold">
                    DRONE TIMELAPSE • STEP 0{activeStep}/0{TOTAL_STEPS}
                  </span>
                </div>

                {currentIdx === 6 && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600/90 backdrop-blur-md text-white font-mono text-[10px] font-bold">
                    ✓ LEAKPROOF • 15-YR WARRANTY
                  </span>
                )}
              </div>

              {/* Center Play Button Overlay when Paused */}
              <AnimatePresence>
                {!isPlaying && (
                  <motion.button
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    onClick={() => setIsPlaying(true)}
                    aria-label="Play Installation Time-Lapse"
                    className="absolute inset-0 m-auto z-20 w-16 h-16 rounded-full bg-[#E87A14]/95 hover:bg-[#D96B12] text-white flex items-center justify-center shadow-2xl border-2 border-white/80 transition-transform hover:scale-105"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Bottom Interactive Video Scrubber & Transport Bar */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-3 sm:p-4 space-y-2.5">
                {/* 7-Chapter Scrubbing Timeline */}
                <div
                  ref={scrubberRef}
                  onPointerDown={(e) => {
                    isScrubbingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    scrubToClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (isScrubbingRef.current) scrubToClientX(e.clientX);
                  }}
                  onPointerUp={() => {
                    isScrubbingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    isScrubbingRef.current = false;
                  }}
                  className="grid grid-cols-7 gap-1 sm:gap-1.5 py-1.5 cursor-pointer touch-none"
                  aria-label="Video timeline scrubber"
                >
                  {INSTALLATION_STEPS.map((s, idx) => (
                    <div
                      key={s.step}
                      title={`Step ${s.step}: ${s.title}`}
                      className="h-1.5 sm:h-2 rounded-full bg-white/25 overflow-hidden hover:scale-y-125 transition-transform"
                    >
                      <div
                        ref={(el) => {
                          scrubberFillRefs.current[idx] = el;
                        }}
                        className="h-full bg-gradient-to-r from-[#E87A14] to-amber-400"
                        style={{ width: '0%' }}
                      />
                    </div>
                  ))}
                </div>

                {/* Video Transport Controls */}
                <div className="flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                    <button
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                      className="w-8 h-8 rounded-lg bg-[#E87A14] hover:bg-[#D96B12] flex items-center justify-center shrink-0 transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>

                    <button
                      onClick={() => jumpToStep(1)}
                      aria-label="Restart Video"
                      title="Restart from Step 1"
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 shrink-0 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <span
                      ref={timecodeRef}
                      className="font-mono text-[11px] text-white/90 tabular-nums shrink-0"
                    >
                      00:00 / {formatTime(TOTAL_DURATION)}
                    </span>

                    <span className="hidden sm:inline-block text-xs font-medium text-white/85 truncate pl-1">
                      • {current.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={cycleSpeed}
                      title="Toggle Playback Speed"
                      className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[10px] font-semibold text-white transition-colors"
                    >
                      {speed}x
                    </button>
                    <button
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-3.5 h-3.5" />
                      ) : (
                        <Maximize2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Thumbnail Filmstrip for Instant Jump */}
            <div className="mt-3.5 grid grid-cols-7 gap-1.5 sm:gap-2">
              {INSTALLATION_STEPS.map((s) => {
                const isActive = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    onClick={() => jumpToStep(s.step)}
                    title={`Jump to Step ${s.step}: ${s.title}`}
                    className={`relative aspect-video rounded-lg overflow-hidden border transition-all ${
                      isActive
                        ? 'border-[#E87A14] ring-2 ring-[#E87A14]/35 scale-[1.03]'
                        : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute bottom-0.5 right-0.5 px-1 rounded text-[8px] font-mono font-bold ${
                        isActive ? 'bg-[#E87A14] text-white' : 'bg-black/70 text-white/90'
                      }`}
                    >
                      0{s.step}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Finish Spec & CTA */}
            <div className="mt-4 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-stone-300 shrink-0"
                  style={{ backgroundColor: selectedHeroColor.hex }}
                />
                <span>
                  Preferred Finish:{' '}
                  <strong className="text-slate-900 font-semibold">{selectedHeroColor.name}</strong>
                </span>
              </div>

              <button
                onClick={() => onOpenQuote('Mangalore Tile Profile Roof')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] text-white text-xs font-bold shadow-md shadow-orange-900/15 hover:scale-[1.03] transition-transform"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Build My Roof With This Process
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
