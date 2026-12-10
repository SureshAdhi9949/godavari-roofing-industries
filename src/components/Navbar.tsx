import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Clock, Award, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingData';

interface NavbarProps {
  onOpenQuote: (defaultProduct?: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#services' },
  { label: 'Catalog', href: '#products' },
  { label: '3D Builder', href: '#assembly' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Precision Status Ribbon */}
      <div
        className={`transition-all duration-300 overflow-hidden bg-[#05080F]/95 border-b border-white/5 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              ISO 9001:2015 CERTIFIED
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3 h-3 text-[#E87A14]" />
              {COMPANY_INFO.shortAddress}
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3 h-3 text-[#E87A14]" />
              Mon–Sat: 8:30 AM – 7:30 PM
            </span>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <span className="hidden sm:inline-flex items-center gap-1 text-amber-400">
              <Award className="w-3.5 h-3.5" />
              JSW Indradhanush+ Authorised Partner
            </span>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#E87A14] transition-colors font-semibold"
            >
              <Phone className="w-3 h-3 text-[#E87A14]" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Architectural Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-2.5">
        <div
          className={`relative rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-panel shadow-[0_18px_50px_rgba(0,0,0,0.65)] py-2.5 px-4 sm:px-5'
              : 'bg-[#0B1220]/70 backdrop-blur-md border border-white/10 py-3 px-4 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand Identity */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#E87A14]/20 to-emerald-500/10 border border-[#E87A14]/40 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Godavari Roofing Industries"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-display font-extrabold text-sm sm:text-base tracking-wide text-white">
                  GODAVARI <span className="text-[#E87A14]">ROOFING</span>
                </span>
                <span className="block font-mono text-[9px] tracking-[0.24em] text-emerald-400 uppercase">
                  INDUSTRIES • JSW PARTNER
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right CTA & Mobile Menu Button */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onOpenQuote()}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_24px_rgba(232,122,20,0.4)] hover:shadow-[0_0_32px_rgba(232,122,20,0.65)] hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                Get Free Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="absolute bottom-0 left-3 right-3 h-[2px] origin-left bg-gradient-to-r from-[#E87A14] via-amber-400 to-emerald-400 rounded-full"
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden mx-3 mt-2 rounded-2xl glass-panel p-4 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2 mb-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 text-xs font-semibold text-slate-200 hover:bg-[#E87A14]/20 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex gap-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-center text-xs font-semibold text-slate-200"
              >
                Call Now
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#E87A14] text-white text-xs font-bold"
              >
                Free Instant Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
