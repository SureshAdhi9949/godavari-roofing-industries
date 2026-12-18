import { useState, FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Calculator,
  Loader2,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/roofingData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { LocationMap } from './LocationMap';
import {
  submitQuoteLead,
  buildWhatsAppQuoteUrl,
  buildMailtoQuoteUrl,
} from '../utils/submitQuote';

export function QuoteAndContact() {
  const [area, setArea] = useState(1500);
  const [selectedProfile, setSelectedProfile] = useState(PRODUCTS[0].name);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const matchedProduct = PRODUCTS.find((p) => p.name === selectedProfile) || PRODUCTS[0];
  const estimatedCost = area * matchedProduct.ratePerSqFt;

  const leadPreview = {
    name,
    phone,
    location,
    profile: selectedProfile,
    areaSqFt: area,
    estimatedCostInr: estimatedCost,
    notes,
  };

  const whatsappUrl = buildWhatsAppQuoteUrl(leadPreview);
  const mailtoUrl = buildMailtoQuoteUrl(leadPreview);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      await submitQuoteLead({
        source: 'Website Contact Form',
        ...leadPreview,
      });
      setSubmitted(true);
    } catch {
      setError(
        'Could not send automatically right now. Please use Send via Email or WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-20 bg-[#FAF7F2] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-55 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
            INSTANT ESTIMATOR & SITE VISIT
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
            Request a Free <span className="text-[#D96B12]">Quote & Site Visit</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Estimate your budget instantly and book a free site visit in Ravulapalem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Cost Estimator + Quote Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-lg">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900">
                  Quote Request Sent to Email!
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you, <span className="text-slate-900 font-semibold">{name}</span>. Your
                  estimate for{' '}
                  <span className="text-[#C85D09] font-bold">{area.toLocaleString()} Sq. Ft.</span>{' '}
                  of {selectedProfile} has been sent to{' '}
                  <span className="text-slate-900 font-medium">{COMPANY_INFO.email}</span>. Our
                  engineer will reach out on{' '}
                  <span className="text-emerald-700 font-mono font-semibold">{phone}</span> shortly.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1FAF53] hover:bg-[#199746] text-white text-xs font-bold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Also Send on WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-[#F4EFE6] hover:bg-stone-200 text-slate-800 text-xs font-semibold"
                  >
                    Calculate Another Roof
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Live Calculator Strip */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#C85D09] uppercase font-semibold">
                      <Calculator className="w-4 h-4" />
                      Live Material Budget Estimator
                    </span>
                    <span className="font-mono text-xs text-emerald-700 font-semibold">
                      ₹{matchedProduct.ratePerSqFt}/sq.ft approx
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-slate-600">Roof Area (Sq. Ft.)</span>
                      <span className="font-mono font-bold text-slate-900 text-sm">
                        {area.toLocaleString()} sq. ft.
                      </span>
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

                  <div className="flex items-center justify-between pt-2 border-t border-stone-200">
                    <div>
                      <span className="block text-[11px] text-slate-500">
                        Estimated Material Value
                      </span>
                      <span className="text-xs text-emerald-700 font-medium">
                        JSW Authentic Mill Quality
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#C85D09]">
                        ₹{estimatedCost.toLocaleString('en-IN')}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-500">
                        *Approx Material Cost
                      </span>
                    </div>
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                      Project Location / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Rajahmundry, Kakinada, Ravulapalem"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                      Required Service / Product
                    </label>
                    <select
                      value={selectedProfile}
                      onChange={(e) => setSelectedProfile(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase text-slate-700 font-medium mb-1.5">
                    Message / Roof Dimensions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share roof length × width or preferred JSW color..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#E87A14] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 space-y-2">
                    <p>{error}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E87A14] text-white font-bold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email App
                      </a>
                      <a
                        href={whatsappUrl}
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

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 min-w-[200px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] text-white font-bold text-sm shadow-md shadow-orange-900/15 hover:scale-[1.01] disabled:opacity-70 disabled:hover:scale-100 transition-transform inline-flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Quote Request
                      </>
                    )}
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 px-5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-700 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#1FAF53]" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Contact Details + Live Google Map */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-5 shadow-sm">
              <h3 className="font-display font-bold text-xl text-slate-900">Contact Information</h3>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200 hover:border-[#E87A14]/45 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 text-[#D96B12] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-500 block">
                    Call Us Anytime
                  </span>
                  <span className="font-display font-bold text-lg text-slate-900">
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200 hover:border-[#E87A14]/45 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-[#C85D09] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-slate-500 block">
                    Email Us
                  </span>
                  <span className="font-semibold text-sm sm:text-base text-slate-900 break-all">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-500 block">
                    Factory & Office Address
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-500 block">
                    Business Hours
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">{COMPANY_INFO.hours}</span>
                </div>
              </div>
            </div>

            {/* Interactive Factory Location Map */}
            <LocationMap />
          </div>
        </div>
      </div>
    </section>
  );
}
