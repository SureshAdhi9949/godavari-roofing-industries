import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Wrench, Sun, ArrowUpRight, ChevronDown, Check } from 'lucide-react';
import { SERVICES } from '../data/roofingData';

interface SolutionsSectionProps {
  onOpenQuote: (defaultProduct?: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Home> = {
  'residential-roofing': Home,
  'commercial-industrial': Building2,
  'renovation-restoration': Wrench,
  'daylight-ventilation': Sun,
};

export function SolutionsSection({ onOpenQuote }: SolutionsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  return (
    <section id="services" className="relative py-20 sm:py-28 bg-[#090F1A] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#E87A14] uppercase font-semibold">
              OUR COMPREHENSIVE SOLUTIONS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
              End-to-End Roofing &{' '}
              <span className="text-[#E87A14]">Engineering Services</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            From residential villa roofs to massive pre-engineered factory sheds, we deliver
            precision craftsmanship tailored to your structural needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Home;
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative rounded-3xl p-6 sm:p-8 border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-[#0F192B] border-[#E87A14]/50 shadow-[0_20px_60px_rgba(232,122,20,0.12)]'
                    : 'bg-[#0D1522]/80 border-white/10 hover:border-white/25'
                }`}
              >
                {/* Top Metallic Accent Line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E87A14] via-amber-400 to-emerald-400 transition-opacity duration-300 ${
                    isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-5">
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div className="shrink-0 p-3 sm:p-3.5 rounded-2xl bg-[#E87A14]/15 border border-[#E87A14]/30 text-[#E87A14] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase block">
                        {service.badge}
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5 leading-snug">
                        {service.name}
                      </h3>
                    </div>
                  </div>

                  <span className="self-start shrink-0 font-mono text-[10px] sm:text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-400/20">
                    {service.metric}
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                  {service.short}
                </p>

                {/* Highlight Chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E87A14]" />
                      {h}
                    </span>
                  ))}
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-white/10 text-sm text-slate-300 leading-relaxed mb-5">
                        {service.details}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
                  >
                    {isExpanded ? 'Hide Engineering Brief' : 'Explore Details'}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#E87A14]' : ''
                      }`}
                    />
                  </button>

                  <button
                    onClick={() => onOpenQuote(service.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E87A14]/15 hover:bg-[#E87A14] text-[#E87A14] hover:text-white border border-[#E87A14]/30 text-xs font-bold transition-all"
                  >
                    Book Site Visit
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
