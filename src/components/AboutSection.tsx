import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Award, MapPin, ShieldCheck } from 'lucide-react';
import { ABOUT_TABS, ABOUT_CREDENTIALS, COMPANY_INFO } from '../data/roofingData';

type TabKey = keyof typeof ABOUT_TABS;

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('story');

  return (
    <section id="about" className="relative py-14 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Architectural Factory & Certification Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-stone-200 bg-[#FAF7F2] shadow-xl group">
              <img
                src={COMPANY_INFO.factoryImage}
                alt="Godavari Roofing Factory & Steel Profiles"
                loading="lazy"
                decoding="async"
                className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />

              {/* Top Floating Coordinates Badge */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-sm font-mono text-[10px] text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D96B12]" />
                16.7387° N, 81.8341° E • RAVULAPALEM
              </div>

              {/* Bottom Certification Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-lg p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#D96B12]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-slate-900">
                      JSW Indradhanush+ Partner
                    </div>
                    <div className="text-xs text-slate-500">Certified Official Roofing Supplier</div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  ISO 9001
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Tabs + Credentials */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
                ABOUT GODAVARI ROOFING INDUSTRIES
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 leading-tight">
                South India&apos;s Roofing Standard in{' '}
                <span className="text-[#D96B12]">Precision & Durability</span>
              </h2>
            </div>

            {/* Interactive Story / Mission / Vision Switcher */}
            <div className="inline-flex flex-wrap max-w-full p-1.5 rounded-2xl bg-[#F4EFE6] border border-stone-200">
              {(Object.keys(ABOUT_TABS) as TabKey[]).map((key) => {
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutTabPill"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] shadow-sm"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="relative z-10">{ABOUT_TABS[key].label}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[76px] rounded-2xl bg-[#FAF7F2] border border-stone-200 p-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-slate-700 leading-relaxed text-sm sm:text-base"
                >
                  {ABOUT_TABS[activeTab].content}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* 4 Core Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {ABOUT_CREDENTIALS.map((cred) => (
                <div
                  key={cred}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAF7F2] border border-stone-200/90 hover:border-[#E87A14]/40 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">{cred}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
