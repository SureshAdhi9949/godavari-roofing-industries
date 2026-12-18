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
    <section id="services" className="relative py-14 sm:py-20 bg-[#FAF7F2] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-55 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
              OUR SOLUTIONS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
              End-to-End Roofing &{' '}
              <span className="text-[#D96B12]">Engineering Services</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Residential villa roofs to pre-engineered factory sheds, built with precision.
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
                    ? 'bg-white border-[#E87A14]/55 shadow-[0_18px_45px_rgba(217,107,18,0.10)]'
                    : 'bg-white/90 border-stone-200 hover:border-stone-300 shadow-sm'
                }`}
              >
                {/* Top Metallic Accent Line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E87A14] via-amber-500 to-emerald-500 transition-opacity duration-300 ${
                    isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-5">
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div className="shrink-0 p-3 sm:p-3.5 rounded-2xl bg-orange-50 border border-orange-200 text-[#D96B12] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase block">
                        {service.badge}
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 mt-0.5 leading-snug">
                        {service.name}
                      </h3>
                    </div>
                  </div>

                  <span className="self-start shrink-0 font-mono text-[10px] sm:text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {service.metric}
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                  {service.short}
                </p>

                {/* Highlight Chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-slate-700"
                    >
                      <Check className="w-3.5 h-3.5 text-[#D96B12]" />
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
                      <div className="pt-4 mt-4 border-t border-stone-200 text-sm text-slate-600 leading-relaxed mb-5">
                        {service.details}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {isExpanded ? 'Hide Engineering Brief' : 'Explore Details'}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#D96B12]' : ''
                      }`}
                    />
                  </button>

                  <button
                    onClick={() => onOpenQuote(service.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-50 hover:bg-[#E87A14] text-[#C85D09] hover:text-white border border-orange-200 hover:border-[#E87A14] text-xs font-bold transition-all"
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
