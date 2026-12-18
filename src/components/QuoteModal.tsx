import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send, Loader2, Mail } from 'lucide-react';
import { PRODUCTS, SERVICES, COMPANY_INFO } from '../data/roofingData';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  submitQuoteLead,
  buildWhatsAppQuoteUrl,
  buildMailtoQuoteUrl,
} from '../utils/submitQuote';

interface QuoteModalProps {
  isOpen: boolean;
  defaultProduct?: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, defaultProduct, onClose }: QuoteModalProps) {
  const [profile, setProfile] = useState(PRODUCTS[0].name);
  const [area, setArea] = useState(1200);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setProfile(defaultProduct);
    }
  }, [defaultProduct]);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
    }
  }, [isOpen]);

  const matched = PRODUCTS.find((p) => p.name === profile) || PRODUCTS[0];
  const estimate = area * matched.ratePerSqFt;

  const leadPreview = {
    name,
    phone,
    location,
    profile,
    areaSqFt: area,
    estimatedCostInr: estimate,
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      await submitQuoteLead({
        source: 'Quick Quote Modal',
        ...leadPreview,
      });
      setSent(true);
    } catch {
      setError(
        'Could not send automatically right now. Please send directly via Email or WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-[#F4EFE6] hover:bg-stone-200 text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-[10px] tracking-[0.22em] text-[#C85D09] uppercase font-semibold block">
              INSTANT COST ESTIMATOR
            </span>
            <h3 className="font-display font-bold text-2xl text-slate-900 mt-1 mb-6">
              Get Instant <span className="text-[#D96B12]">Roofing Estimate</span>
            </h3>

            {sent ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-display font-bold text-xl text-slate-900">
                  Quote Request Sent to Email!
                </h4>
                <p className="text-slate-600 text-sm">
                  Your inquiry for{' '}
                  <span className="text-[#C85D09] font-bold">{area} Sq. Ft.</span> of {profile} has
                  been sent to{' '}
                  <span className="text-slate-900 font-medium">{COMPANY_INFO.email}</span>. Our
                  engineer will call <span className="text-emerald-700 font-semibold">{phone}</span>{' '}
                  shortly.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                  <a
                    href={buildWhatsAppQuoteUrl(leadPreview)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1FAF53] hover:bg-[#199746] text-white font-bold text-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Also Send on WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSent(false);
                      onClose();
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#E87A14] hover:bg-[#D96B12] text-white font-bold text-xs"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                    Select Roofing Profile / Service
                  </label>
                  <select
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                    <option value="PEB Shed & Structural Steel">PEB Shed & Structural Steel</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500 font-mono uppercase">Estimated Area</span>
                    <span className="font-mono font-bold text-[#C85D09]">{area} sq ft</span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={10000}
                    step={100}
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full copper-slider"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-500 block">
                      Estimated Material Cost
                    </span>
                    <span className="text-xs text-emerald-700 font-semibold">
                      Includes JSW Quality Guarantee
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-2xl text-[#C85D09]">
                      ₹{estimate.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-500 block">*Approximate</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="10-digit Mobile *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  placeholder="City / Location (e.g., Rajahmundry, Ravulapalem)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                />

                {error && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 space-y-2">
                    <p>{error}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildMailtoQuoteUrl(leadPreview)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E87A14] text-white font-bold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open Email App
                      </a>
                      <a
                        href={buildWhatsAppQuoteUrl(leadPreview)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1FAF53] hover:bg-[#199746] text-white font-bold"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] text-white font-bold text-sm shadow-md shadow-orange-900/15 hover:scale-[1.01] disabled:opacity-70 disabled:hover:scale-100 transition-transform flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending to Godavari Roofing...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Request Formal Detailed Quotation
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
