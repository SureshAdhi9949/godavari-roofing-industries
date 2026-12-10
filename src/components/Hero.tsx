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
} from 'lucide-react';
import { COMPANY_INFO, STATS } from '../data/roofingData';

interface HeroProps {
  onOpenQuote: (defaultProduct?: string) => void;
  selectedHeroColor: { name: string; hex: string };
  onSelectHeroColor: (color: { name: string; hex: string }) => void;
}

const HERO_SWATCHES = [
  { name: 'Terracotta Orange', hex: '#D96B27', dark: '#8A3B0E' },
  { name: 'Tile Red', hex: '#B9382C', dark: '#6E1D15' },
  { name: 'Royal Blue', hex: '#1E4C9A', dark: '#102A5C' },
  { name: 'Turquoise Green', hex: '#0E7C6B', dark: '#06483E' },
  { name: 'Charcoal Slate', hex: '#374151', dark: '#1B2028' },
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
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });

  const activeSwatch =
    HERO_SWATCHES.find((s) => s.name === selectedHeroColor.name) || HERO_SWATCHES[0];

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
      className="relative min-h-screen flex flex-col justify-between pt-32 sm:pt-36 pb-10 overflow-hidden bg-[#070B12]"
    >
      {/* Background Photo + Cinematic Atmospheric Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={COMPANY_INFO.heroImage}
          alt="Godavari Roofing Premium Color Coated Roofing"
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B12]/90 via-[#070B12]/80 to-[#070B12]" />
        <div className="absolute inset-0 blueprint-grid opacity-70" />
        {/* Interactive Mouse-Tracking Blueprint Glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(232,122,20,0.14), transparent 65%)`,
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
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                JSW Indradhanush+ Certified
              </span>
              <span className="text-slate-600">|</span>
              <span className="font-mono text-[11px] text-slate-300 uppercase">
                ISO 9001:2015
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#E87A14] font-semibold uppercase mb-3">
                PREMIUM COLOR COATED ROOFING • RAVULAPALEM & AP
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] tracking-tight text-white">
                Strong. Durable.
                <br />
                <span className="text-metallic">Weatherproof.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              Engineered for extreme durability, coastal monsoon protection, and architectural
              beauty. Authentic <span className="text-white font-semibold">JSW Steel</span> sheets,
              Mangalore tile profiles, and turnkey PEB steel structures built to last decades.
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
                className="group relative inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white font-bold text-sm tracking-wide shadow-[0_14px_40px_rgba(232,122,20,0.4)] hover:shadow-[0_18px_50px_rgba(232,122,20,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                Get Free Instant Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-slate-100 font-semibold text-sm transition-all"
              >
                View Our Completed Roofs
              </a>
            </motion.div>

            {/* Quick Trust Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400 font-mono"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                15+ Yr Anti-Corrosion Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#E87A14]" />
                55% Al-Zn Galvalume Core
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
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
            <div className="relative rounded-3xl glass-panel p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden">
              {/* Ambient glow synced to chosen roof color */}
              <div
                className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-30 transition-colors duration-500 pointer-events-none"
                style={{ backgroundColor: activeSwatch.hex }}
              />

              {/* Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 relative z-10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#E87A14] uppercase block">
                    LIVE ROOF STUDIO
                  </span>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white">
                    JSW Indradhanush+ Visualizer
                  </h3>
                </div>
                <div className="self-start sm:self-auto flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-white/10">
                  <button
                    onClick={() => setWeatherMode('monsoon')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                      weatherMode === 'monsoon'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <CloudRain className="w-3.5 h-3.5" />
                    Monsoon
                  </button>
                  <button
                    onClick={() => setWeatherMode('solar')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                      weatherMode === 'solar'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    45°C Heat
                  </button>
                </div>
              </div>

              {/* Interactive Isometric SVG Architectural Villa & Roof */}
              <div className="relative rounded-2xl bg-[#070B12]/90 border border-white/10 p-4 overflow-hidden">
                <div className="blueprint-grid-fine absolute inset-0 opacity-60" />

                <svg viewBox="0 0 420 230" className="w-full h-auto relative z-10">
                  <defs>
                    <linearGradient id="roofFaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={activeSwatch.hex} />
                      <stop offset="100%" stopColor={activeSwatch.dark} />
                    </linearGradient>
                    <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1E293B" />
                      <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                  </defs>

                  {/* Weather Simulation Effects */}
                  {weatherMode === 'monsoon' ? (
                    <g opacity="0.7">
                      {[60, 120, 180, 240, 300, 350].map((x, idx) => (
                        <motion.line
                          key={x}
                          x1={x}
                          y1={10}
                          x2={x - 12}
                          y2={32}
                          stroke="#38BDF8"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: [0, 58], opacity: [0, 0.9, 0] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: idx * 0.16,
                            ease: 'linear',
                          }}
                        />
                      ))}
                    </g>
                  ) : (
                    <g>
                      <motion.circle
                        cx="360"
                        cy="36"
                        r="18"
                        fill="#F59E0B"
                        opacity="0.25"
                        animate={{ scale: [1, 1.25, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                      />
                      <circle cx="360" cy="36" r="10" fill="#FBBF24" />
                      {[160, 220, 275].map((x, idx) => (
                        <motion.path
                          key={x}
                          d={`M ${x + 30},32 L ${x},78 L ${x - 26},42`}
                          fill="none"
                          stroke="#FBBF24"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.6, repeat: Infinity, delay: idx * 0.3 }}
                        />
                      ))}
                    </g>
                  )}

                  {/* Ground Shadow */}
                  <ellipse cx="210" cy="204" rx="160" ry="12" fill="rgba(0,0,0,0.55)" />

                  {/* House Main Body */}
                  <polygon
                    points="85,120 225,120 225,198 85,198"
                    fill="url(#wallGrad)"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="225,120 345,102 345,180 225,198"
                    fill="#0B1220"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />

                  {/* Glowing Architectural Windows */}
                  <rect x="108" y="142" width="44" height="32" rx="3" fill="#0EA5E9" fillOpacity="0.22" stroke="#38BDF8" strokeOpacity="0.5" />
                  <rect x="170" y="145" width="32" height="53" rx="2" fill="#E87A14" fillOpacity="0.25" stroke="#E87A14" strokeOpacity="0.6" />
                  <polygon points="248,136 286,130 286,162 248,168" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeOpacity="0.4" />
                  <polygon points="300,128 330,123 330,155 300,160" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeOpacity="0.4" />

                  {/* Steel Purlin Truss Under-Frame */}
                  <polygon points="75,120 155,66 235,120" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />

                  {/* Dynamic Colored JSW Roof Slope */}
                  <motion.polygon
                    points="155,58 292,42 362,102 225,124"
                    fill="url(#roofFaceGrad)"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.5"
                    animate={{ fill: activeSwatch.hex }}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Front Gable Overhang */}
                  <polygon
                    points="68,122 155,58 232,124 224,129 155,67 74,127"
                    fill={activeSwatch.dark}
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                  />

                  {/* Corrugated Profile Ribs on Roof */}
                  {[0.15, 0.3, 0.45, 0.6, 0.75, 0.88].map((t, i) => {
                    const x1 = 155 + (292 - 155) * t;
                    const y1 = 58 + (42 - 58) * t;
                    const x2 = 225 + (362 - 225) * t;
                    const y2 = 124 + (102 - 124) * t;
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.2"
                      />
                    );
                  })}

                  {/* Ridge Capping Highlight */}
                  <line
                    x1="155"
                    y1="58"
                    x2="292"
                    y2="42"
                    stroke="#FFFFFF"
                    strokeOpacity="0.7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Weather Status Overlay */}
                <div className="mt-2 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-emerald-400">
                    {weatherMode === 'monsoon'
                      ? '● EPDM Crest Seal: 0% Leakage'
                      : '● Al-Zn Coating: High Heat Reflectance'}
                  </span>
                  <span className="text-slate-400">Gauge: 0.50mm</span>
                </div>
              </div>

              {/* Color Swatch Selector */}
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-slate-400 font-medium">Select JSW Finish Color:</span>
                  <span className="font-mono font-semibold text-white">{activeSwatch.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {HERO_SWATCHES.map((swatch) => {
                    const isSelected = swatch.name === activeSwatch.name;
                    return (
                      <button
                        key={swatch.name}
                        onClick={() => onSelectHeroColor({ name: swatch.name, hex: swatch.hex })}
                        title={swatch.name}
                        className={`relative w-9 h-9 rounded-xl transition-all ${
                          isSelected
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0D1522] scale-110'
                            : 'opacity-75 hover:opacity-100 hover:scale-105'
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
              className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 sm:px-5 sm:py-4 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center hover:border-[#E87A14]/40 transition-colors overflow-hidden"
            >
              <div className="min-w-0 order-2 sm:order-1">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight tracking-tight">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                  {stat.label}
                </div>
              </div>
              <span className="order-1 sm:order-2 self-start sm:self-center shrink-0 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-[#E87A14]/10 text-[#E87A14] border border-[#E87A14]/20">
                {stat.unit}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Trust Marquee & Scroll Indicator */}
      <div className="relative z-10 mt-8 border-y border-white/5 bg-white/[0.02] py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-10 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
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
              <span className="w-1.5 h-1.5 rounded-full bg-[#E87A14]" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="relative z-10 mx-auto mt-4 hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-slate-400 hover:text-[#E87A14] transition-colors"
      >
        Scroll to Explore
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
