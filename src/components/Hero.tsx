import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CloudRain,
  Sun,
  Award,
  Layers,
  ChevronDown,
  Play,
  Pause,
} from 'lucide-react';
import { COMPANY_INFO, STATS } from '../data/roofingData';

interface HeroProps {
  onOpenQuote: (defaultProduct?: string) => void;
  selectedHeroColor: { name: string; hex: string };
  onSelectHeroColor: (color: { name: string; hex: string }) => void;
}

const HERO_SWATCHES = [
  {
    name: 'Terracotta Orange',
    hex: '#D96B27',
    image: '/images/hero-roof-terracotta.jpg',
  },
  {
    name: 'Tile Red',
    hex: '#B9382C',
    image: '/images/hero-roof-red.jpg',
  },
  {
    name: 'Royal Blue',
    hex: '#1E4C9A',
    image: '/images/hero-roof-blue.jpg',
  },
  {
    name: 'Turquoise Green',
    hex: '#0E7C6B',
    image: '/images/hero-roof-green.jpg',
  },
  {
    name: 'Charcoal Slate',
    hex: '#374151',
    image: '/images/hero-roof-slate.jpg',
  },
];

const RAIN_STREAKS = [
  { left: '6%', delay: 0.0, duration: 0.72 },
  { left: '13%', delay: 0.25, duration: 0.68 },
  { left: '20%', delay: 0.5, duration: 0.76 },
  { left: '28%', delay: 0.12, duration: 0.7 },
  { left: '36%', delay: 0.4, duration: 0.66 },
  { left: '44%', delay: 0.18, duration: 0.74 },
  { left: '52%', delay: 0.55, duration: 0.69 },
  { left: '60%', delay: 0.08, duration: 0.75 },
  { left: '68%', delay: 0.34, duration: 0.67 },
  { left: '76%', delay: 0.62, duration: 0.71 },
  { left: '84%', delay: 0.22, duration: 0.73 },
  { left: '92%', delay: 0.46, duration: 0.68 },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const stepTime = 24;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Hero({ onOpenQuote, selectedHeroColor, onSelectHeroColor }: HeroProps) {
  const [weatherMode, setWeatherMode] = useState<'monsoon' | 'solar'>('monsoon');
  const [autoPreview, setAutoPreview] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });

  const activeSwatch =
    HERO_SWATCHES.find((s) => s.name === selectedHeroColor.name) || HERO_SWATCHES[0];

  useEffect(() => {
    if (!autoPreview) return;
    const timer = setInterval(() => {
      const idx = HERO_SWATCHES.findIndex((s) => s.name === selectedHeroColor.name);
      const next = HERO_SWATCHES[(idx + 1) % HERO_SWATCHES.length];
      onSelectHeroColor({ name: next.name, hex: next.hex });
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPreview, selectedHeroColor.name, onSelectHeroColor]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-32 sm:pt-36 pb-10 overflow-hidden bg-[#FAF7F2]"
    >
      {/* Background Photo + Warm Cream Atmospheric Veil */}
      <div className="absolute inset-0 z-0">
        <img
          src={COMPANY_INFO.heroImage}
          alt="Godavari Roofing Premium Color Coated Roofing"
          className="w-full h-full object-cover object-center opacity-[0.11] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/95 via-[#FAF7F2]/85 to-[#FAF7F2]" />
        <div className="absolute inset-0 blueprint-grid opacity-70" />
        {/* Subtle Warm Mouse-Tracking Highlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(232,122,20,0.07), transparent 65%)`,
          }}
        />
      </div>

      {/* Main Split Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Kinetic Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-stone-200 shadow-sm backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-amber-700 uppercase">
                JSW Indradhanush+ Certified
              </span>
              <span className="text-stone-300">|</span>
              <span className="font-mono text-[11px] text-slate-600 uppercase">
                ISO 9001:2015
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#C85D09] font-semibold uppercase mb-3">
                PREMIUM COLOR COATED ROOFING • RAVULAPALEM & AP
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] tracking-tight text-slate-900">
                Strong. Durable.
                <br />
                <span className="text-metallic">Weatherproof.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              Authentic <span className="text-slate-900 font-semibold">JSW Steel</span> sheets,
              Mangalore tile profiles, and turnkey PEB structures engineered for coastal weather.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                onClick={() => onOpenQuote('Color Coated Roofing Sheets')}
                className="group relative inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] text-white font-bold text-sm tracking-wide shadow-lg shadow-orange-900/15 hover:shadow-xl hover:shadow-orange-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                Get Free Instant Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-white hover:bg-[#F4EFE6] border border-stone-300 text-slate-800 font-semibold text-sm shadow-sm transition-all"
              >
                View Our Completed Roofs
              </a>
            </motion.div>

            {/* Quick Trust Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-600 font-mono"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                15+ Yr Anti-Corrosion Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#D96B12]" />
                55% Al-Zn Galvalume Core
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                3–5 Day Residential Handover
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Live Roof Profile & Weather-Shield Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] overflow-hidden">
              {/* Subtle accent tint synced to chosen roof color */}
              <div
                className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-15 transition-colors duration-500 pointer-events-none"
                style={{ backgroundColor: activeSwatch.hex }}
              />

              {/* Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 relative z-10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C85D09] uppercase block font-semibold">
                    LIVE ROOF STUDIO
                  </span>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                    JSW Indradhanush+ Visualizer
                  </h3>
                </div>
                <div className="self-start sm:self-auto flex items-center gap-1 p-1 rounded-xl bg-[#F4EFE6] border border-stone-200">
                  <button
                    onClick={() => setWeatherMode('monsoon')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                      weatherMode === 'monsoon'
                        ? 'bg-white text-sky-700 border border-sky-200 shadow-sm'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <CloudRain className="w-3.5 h-3.5" />
                    Monsoon
                  </button>
                  <button
                    onClick={() => setWeatherMode('solar')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                      weatherMode === 'solar'
                        ? 'bg-white text-amber-700 border border-amber-200 shadow-sm'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    45°C Heat
                  </button>
                </div>
              </div>

              {/* Photorealistic Real-Time Villa & Roof Visualizer */}
              <div className="relative rounded-2xl bg-[#FAF7F2] border border-stone-200 p-2 sm:p-2.5 overflow-hidden">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 select-none">
                  {/* Continuous Live Drone Motion & Weather Atmosphere */}
                  <motion.div
                    animate={{ scale: [1.02, 1.06, 1.02], x: ['0%', '-0.8%', '0%'] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute inset-0 transition-[filter] duration-700 ${
                      weatherMode === 'monsoon'
                        ? 'brightness-[0.88] contrast-[1.06] saturate-[0.94]'
                        : 'brightness-[1.04] saturate-[1.08]'
                    }`}
                  >
                    {HERO_SWATCHES.map((swatch) => {
                      const isActive = swatch.name === activeSwatch.name;
                      return (
                        <img
                          key={swatch.name}
                          src={swatch.image}
                          alt={`JSW ${swatch.name} Roof Finish`}
                          draggable={false}
                          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                            isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        />
                      );
                    })}
                  </motion.div>

                  {/* Live Weather Simulation Effects */}
                  {weatherMode === 'monsoon' ? (
                    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                      {/* Overcast Monsoon Sky Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/45 via-sky-900/10 to-transparent" />
                      {RAIN_STREAKS.map((drop, idx) => (
                        <motion.div
                          key={idx}
                          animate={{ y: ['-15%', '115%'], x: [0, -22], opacity: [0, 0.65, 0] }}
                          transition={{
                            duration: drop.duration,
                            repeat: Infinity,
                            delay: drop.delay,
                            ease: 'linear',
                          }}
                          className="absolute top-0 w-[1.5px] h-11 bg-gradient-to-b from-transparent via-sky-100/80 to-transparent rotate-12"
                          style={{ left: drop.left }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                      {/* Warm Solar Sun Orb & Heat-Reflectance Shimmer */}
                      <motion.div
                        animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.75, 0.45] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-amber-400/35 blur-2xl"
                      />
                      <motion.div
                        animate={{ x: ['-40%', '140%'] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent -skew-x-12"
                      />
                    </div>
                  )}

                  {/* Subtle Bottom Readability Scrim */}
                  <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

                  {/* Top Live HUD Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 z-30 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {activeSwatch.name}
                    </span>
                    <button
                      onClick={() => setAutoPreview((p) => !p)}
                      title={autoPreview ? 'Pause Color Auto-Preview' : 'Auto-Cycle Colors'}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 hover:bg-[#E87A14] backdrop-blur-md border border-white/15 font-mono text-[10px] text-white transition-colors"
                    >
                      {autoPreview ? (
                        <>
                          <Pause className="w-2.5 h-2.5" />
                          Live Cycle
                        </>
                      ) : (
                        <>
                          <Play className="w-2.5 h-2.5 fill-current" />
                          Paused
                        </>
                      )}
                    </button>
                  </div>

                  {/* Bottom Telemetry Overlay */}
                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 z-30 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-emerald-300 font-medium">
                      {weatherMode === 'monsoon'
                        ? '● EPDM Crest Seal: 0% Leakage'
                        : '● Al-Zn Shield: High Heat Reflectance'}
                    </span>
                    <span className="hidden sm:inline-block px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-slate-200">
                      0.50mm JSW
                    </span>
                  </div>
                </div>
              </div>

              {/* Color Swatch Selector */}
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-slate-600 font-medium">Select JSW Finish Color:</span>
                  <span className="font-mono font-semibold text-slate-900">{activeSwatch.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {HERO_SWATCHES.map((swatch) => {
                    const isSelected = swatch.name === activeSwatch.name;
                    return (
                      <button
                        key={swatch.name}
                        onClick={() => {
                          setAutoPreview(false);
                          onSelectHeroColor({ name: swatch.name, hex: swatch.hex });
                        }}
                        title={swatch.name}
                        className={`relative w-9 h-9 rounded-xl transition-all ${
                          isSelected
                            ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-white scale-110 shadow-sm'
                            : 'opacity-80 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Key Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white border border-stone-200/90 shadow-sm p-4 sm:px-5 sm:py-4 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center hover:border-[#E87A14]/50 transition-colors overflow-hidden"
            >
              <div className="min-w-0 order-2 sm:order-1">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight tracking-tight">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-snug">
                  {stat.label}
                </div>
              </div>
              <span className="order-1 sm:order-2 self-start sm:self-center shrink-0 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-orange-50 text-[#C85D09] border border-orange-200 font-semibold">
                {stat.unit}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Trust Marquee & Scroll Indicator */}
      <div className="relative z-10 mt-8 border-y border-stone-200/80 bg-[#F4EFE6]/80 py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-10 font-mono text-[11px] tracking-[0.2em] text-slate-600 uppercase">
          {[
            'JSW INDRADHANUSH+ AUTHORISED PARTNER',
            'ISO 9001:2015 CERTIFIED',
            'MANGALORE TILE PROFILES',
            'COLD-ROLLED C & Z PURLINS',
            'MULTIWALL POLYCARBONATE SKYLIGHTS',
            'GRADE 304 SS TURBO VENTILATORS',
            '2,500+ COMPLETED ROOFS ACROSS AP',
            'JSW INDRADHANUSH+ AUTHORISED PARTNER',
            'ISO 9001:2015 CERTIFIED',
            'MANGALORE TILE PROFILES',
            'COLD-ROLLED C & Z PURLINS',
          ].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D96B12]" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="relative z-10 mx-auto mt-4 hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-slate-500 hover:text-[#D96B12] transition-colors"
      >
        Scroll to Explore
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
