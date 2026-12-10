import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { INSTALLATION_STEPS } from '../data/roofingData';

interface InteractiveAssemblyProps {
  selectedHeroColor: { name: string; hex: string };
  onOpenQuote: (defaultProduct?: string) => void;
}

export function InteractiveAssembly({
  selectedHeroColor,
  onOpenQuote,
}: InteractiveAssemblyProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev >= 7 ? 1 : prev + 1));
    }, 3200);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const current = INSTALLATION_STEPS[activeStep - 1];

  return (
    <section id="assembly" className="relative py-20 sm:py-28 bg-[#090F1A] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-55 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#E87A14] uppercase font-semibold">
              7-STEP PRECISION INSTALLATION & INTERACTIVE HOUSE BUILDER
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
              Watch Your Roof{' '}
              <span className="text-[#E87A14]">Come to Life</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-white transition-all"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#E87A14]" />
                  Auto-Build: ON
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                  Auto-Build: PAUSED
                </>
              )}
            </button>
            <button
              onClick={() => {
                setAutoPlay(false);
                setActiveStep((s) => (s <= 1 ? 7 : s - 1));
              }}
              aria-label="Previous Step"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setAutoPlay(false);
                setActiveStep((s) => (s >= 7 ? 1 : s + 1));
              }}
              aria-label="Next Step"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 7-Step Interactive Timeline Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {INSTALLATION_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              const isDone = item.step < activeStep;

              return (
                <button
                  key={item.step}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveStep(item.step);
                  }}
                  className={`w-full text-left rounded-2xl p-4 border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'bg-[#0F1B2E] border-[#E87A14]/60 shadow-[0_12px_35px_rgba(232,122,20,0.16)]'
                      : 'bg-[#0D1522]/60 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#E87A14] text-white'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/30'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : `0${item.step}`}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display font-bold text-sm sm:text-base leading-snug ${
                          isActive ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="font-mono text-[10px] text-[#E87A14] shrink-0">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed overflow-hidden"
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

          {/* Right: Live Architectural Cross-Section & Layer-by-Layer Construction Visualizer */}
          <div className="lg:col-span-7 flex flex-col rounded-3xl glass-panel p-5 sm:p-7 shadow-2xl relative overflow-hidden">
            {/* Phase Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#E87A14] uppercase block">
                  {current.tag}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  Step {activeStep} of 7 — {current.title}
                </h3>
              </div>
              <span className="font-mono text-[11px] px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/30">
                {current.precision}
              </span>
            </div>

            {/* Live Layered SVG House & Roof Assembly Canvas */}
            <div className="relative flex-1 min-h-[240px] sm:min-h-[380px] rounded-2xl bg-[#060A11] border border-white/10 overflow-hidden flex items-center justify-center p-2 sm:p-4">
              <div className="blueprint-grid-fine absolute inset-0 opacity-75" />

              <svg viewBox="0 0 560 320" className="w-full h-full max-h-[380px] relative z-10">
                {/* Ground Slab & Foundation (Always visible) */}
                <rect x="40" y="275" width="480" height="12" rx="4" fill="#1E293B" />
                <rect x="95" y="175" width="370" height="100" fill="#0F172A" stroke="#334155" strokeWidth="2" />

                {/* Architectural Windows & Door */}
                <rect x="135" y="205" width="60" height="40" rx="4" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeOpacity="0.45" />
                <rect x="250" y="200" width="60" height="75" rx="4" fill="#E87A14" fillOpacity="0.18" stroke="#E87A14" strokeOpacity="0.5" />
                <rect x="365" y="205" width="60" height="40" rx="4" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeOpacity="0.45" />

                {/* STEP 1: Digital Laser Measurement Beams */}
                {activeStep === 1 && (
                  <g>
                    <motion.line
                      x1="95"
                      y1="165"
                      x2="465"
                      y2="165"
                      stroke="#EF4444"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <motion.line
                      x1="280"
                      y1="62"
                      x2="280"
                      y2="175"
                      stroke="#EF4444"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    <circle cx="95" cy="165" r="5" fill="#EF4444" />
                    <circle cx="465" cy="165" r="5" fill="#EF4444" />
                    <rect x="215" y="146" width="130" height="20" rx="4" fill="#070B12" stroke="#EF4444" />
                    <text x="280" y="160" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontFamily="monospace">
                      SPAN: 42.5 FT ±1MM
                    </text>
                  </g>
                )}

                {/* STEP 2+: CAD Blueprint Ghost Roof Outline */}
                {activeStep >= 2 && (
                  <motion.polygon
                    initial={{ opacity: 0 }}
                    animate={{ opacity: activeStep === 2 ? 0.95 : 0.25 }}
                    points="75,175 280,68 485,175"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                )}

                {/* STEP 3+: Cold-Rolled C & Z Steel Purlin Truss Skeleton */}
                {activeStep >= 3 && (
                  <motion.g
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Main Steel Rafters */}
                    <line x1="78" y1="175" x2="280" y2="70" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
                    <line x1="482" y1="175" x2="280" y2="70" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
                    <line x1="95" y1="175" x2="465" y2="175" stroke="#64748B" strokeWidth="4" />
                    {/* Truss Struts */}
                    <line x1="280" y1="70" x2="280" y2="175" stroke="#64748B" strokeWidth="3" />
                    <line x1="180" y1="122" x2="180" y2="175" stroke="#64748B" strokeWidth="2.5" />
                    <line x1="380" y1="122" x2="380" y2="175" stroke="#64748B" strokeWidth="2.5" />
                    <line x1="180" y1="122" x2="280" y2="175" stroke="#475569" strokeWidth="2" />
                    <line x1="380" y1="122" x2="280" y2="175" stroke="#475569" strokeWidth="2" />
                    {/* C/Z Purlin Nodes */}
                    {[120, 165, 210, 250].map((x, idx) => (
                      <circle key={idx} cx={x} cy={175 - (x - 78) * 0.52} r="3.5" fill="#E87A14" />
                    ))}
                  </motion.g>
                )}

                {/* STEP 4+: Thermal Insulation Underlayment & Waterproof Layer */}
                {activeStep >= 4 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <polyline
                      points="72,172 280,64 488,172"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeOpacity="0.85"
                    />
                  </motion.g>
                )}

                {/* STEP 5+: JSW Color-Coated Roofing Sheets Cladding */}
                {activeStep >= 5 && (
                  <motion.g
                    initial={{ opacity: 0, y: -22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                  >
                    <polygon
                      points="64,174 280,58 496,174 488,182 280,68 72,182"
                      fill={selectedHeroColor.hex}
                      stroke="#FFFFFF"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                    {/* Sheet Ribs */}
                    {[120, 160, 200, 240, 320, 360, 400, 440].map((x) => {
                      const yTop = x < 280 ? 174 - ((x - 64) / 216) * 116 : 58 + ((x - 280) / 216) * 116;
                      return (
                        <circle key={x} cx={x} cy={yTop + 2} r="2" fill="rgba(255,255,255,0.45)" />
                      );
                    })}
                  </motion.g>
                )}

                {/* STEP 6+: EPDM Fasteners, Ridge Capping & Rain Gutters */}
                {activeStep >= 6 && (
                  <motion.g
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45 }}
                  >
                    {/* Ridge Cap Crown */}
                    <path
                      d="M 256,71 L 280,52 L 304,71"
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Gutters & Downspouts */}
                    <rect x="60" y="176" width="14" height="10" rx="2" fill="#E87A14" />
                    <rect x="64" y="186" width="6" height="88" fill="#64748B" />
                    <rect x="486" y="176" width="14" height="10" rx="2" fill="#E87A14" />
                    <rect x="490" y="186" width="6" height="88" fill="#64748B" />
                  </motion.g>
                )}

                {/* STEP 7: Rain Water-Test & ISO Warranty Shield */}
                {activeStep === 7 && (
                  <g>
                    {[120, 180, 240, 320, 380, 440].map((x, i) => (
                      <motion.line
                        key={x}
                        x1={x}
                        y1={12}
                        x2={x - 10}
                        y2={30}
                        stroke="#38BDF8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        animate={{ y: [0, 50], opacity: [0, 1, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
                      />
                    ))}
                    <motion.g
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <rect x="175" y="16" width="210" height="28" rx="14" fill="#064E3B" stroke="#34D399" />
                      <text x="280" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        ✓ WATER TEST PASSED • 15 YR WARRANTY
                      </text>
                    </motion.g>
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Progress & CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {INSTALLATION_STEPS.map((s) => (
                  <button
                    key={s.step}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveStep(s.step);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      s.step === activeStep
                        ? 'w-8 bg-[#E87A14]'
                        : s.step < activeStep
                        ? 'w-4 bg-emerald-400'
                        : 'w-3 bg-white/15'
                    }`}
                    aria-label={`Go to step ${s.step}`}
                  />
                ))}
              </div>

              <button
                onClick={() => onOpenQuote('Mangalore Tile Profile Roof')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white text-xs font-bold shadow-lg hover:scale-[1.03] transition-transform"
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
