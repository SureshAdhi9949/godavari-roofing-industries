import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Users,
  Droplets,
  Zap,
  IndianRupee,
  Star,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';
import { ADVANTAGES, TESTIMONIALS, FAQS } from '../data/roofingData';

const ADV_ICONS = [ShieldCheck, Award, Users, Droplets, Zap, IndianRupee];

export function TrustTestimonialsFaq() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeReview = TESTIMONIALS[reviewIdx];

  return (
    <section className="relative py-14 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* The Godavari Advantage — 6 Engineering Pillars */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
              THE GODAVARI ADVANTAGE
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
              Why Property Owners <span className="text-[#D96B12]">Trust Us</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Genuine JSW materials backed by certified in-house engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADVANTAGES.map((item, idx) => {
              const Icon = ADV_ICONS[idx % ADV_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group rounded-3xl bg-[#FAF7F2] border border-stone-200 hover:border-[#E87A14]/50 p-6 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#D96B12] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-slate-600 font-medium">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Split Section: Client Feedback & Interactive FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Client Testimonials Spotlight */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FAF7F2] border border-stone-200 p-6 sm:p-8 relative overflow-hidden shadow-sm">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#E87A14]/10 blur-3xl pointer-events-none" />

            <span className="font-mono text-xs tracking-[0.22em] text-[#C85D09] uppercase font-semibold">
              CLIENT FEEDBACK
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1 mb-6">
              What Our Clients Say
            </h3>

            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: activeReview.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>

            <div className="min-h-[108px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.name}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed italic">
                    &ldquo;{activeReview.comment}&rdquo;
                  </p>
                  <div className="mt-6">
                    <div className="font-display font-bold text-slate-900 text-base">
                      {activeReview.name}
                    </div>
                    <div className="font-mono text-xs text-emerald-700 font-medium mt-0.5">
                      {activeReview.role} • {activeReview.location}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.name}
                    onClick={() => setReviewIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === reviewIdx ? 'w-7 bg-[#E87A14]' : 'w-2 bg-stone-300'
                    }`}
                    aria-label={`Review ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setReviewIdx((i) => (i <= 0 ? TESTIMONIALS.length - 1 : i - 1))
                  }
                  aria-label="Previous Review"
                  className="p-2 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-slate-700 shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setReviewIdx((i) => (i >= TESTIMONIALS.length - 1 ? 0 : i + 1))
                  }
                  aria-label="Next Review"
                  className="p-2 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-slate-700 shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <div className="mb-4">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C85D09] uppercase font-semibold">
                GOT QUESTIONS?
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Frequently Asked Questions
              </h3>
            </div>

            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'bg-[#FAF7F2] border-[#E87A14]/50 shadow-sm'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-slate-900">
                      {faq.q}
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#D96B12]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-stone-200 pt-3">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
