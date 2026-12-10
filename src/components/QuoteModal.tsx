import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';
import { PRODUCTS, SERVICES } from '../data/roofingData';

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
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setProfile(defaultProduct);
    }
  }, [defaultProduct]);

  const matched = PRODUCTS.find((p) => p.name === profile) || PRODUCTS[0];
  const estimate = area * matched.ratePerSqFt;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D1522] border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-[10px] tracking-[0.22em] text-[#E87A14] uppercase block">
              INSTANT COST ESTIMATOR
            </span>
            <h3 className="font-display font-bold text-2xl text-white mt-1 mb-6">
              Get Instant <span className="text-[#E87A14]">Roofing Estimate</span>
            </h3>

            {sent ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-display font-bold text-xl text-white">
                  Estimate Request Sent!
                </h4>
                <p className="text-slate-300 text-sm">
                  We received your estimate for{' '}
                  <span className="text-amber-400 font-bold">{area} Sq. Ft.</span> of {profile}.
                  Our engineer will call <span className="text-emerald-400">{phone}</span> shortly.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#E87A14] text-white font-bold text-xs"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                    Select Roofing Profile / Service
                  </label>
                  <select
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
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
                    <span className="text-slate-400 font-mono uppercase">Estimated Area</span>
                    <span className="font-mono font-bold text-[#E87A14]">{area} sq ft</span>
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

                <div className="p-4 rounded-2xl bg-[#070B12] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-400 block">
                      Estimated Material Cost
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold">
                      Includes JSW Quality Guarantee
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-2xl text-amber-400">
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="10-digit Mobile *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white font-bold text-sm shadow-lg shadow-[#E87A14]/30 hover:scale-[1.01] transition-transform flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Request Formal Detailed Quotation
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
