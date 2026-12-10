import { useState, FormEvent } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2, MessageCircle, Calculator } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/roofingData';

export function QuoteAndContact() {
  const [area, setArea] = useState(1500);
  const [selectedProfile, setSelectedProfile] = useState(PRODUCTS[0].name);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const matchedProduct = PRODUCTS.find((p) => p.name === selectedProfile) || PRODUCTS[0];
  const estimatedCost = area * matchedProduct.ratePerSqFt;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(
    `Hello Godavari Roofing, I would like a quote for ${area} sq.ft of ${selectedProfile}. Location: ${
      location || 'Andhra Pradesh'
    }. Name: ${name || 'Customer'}`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#090F1A] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-45 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs tracking-[0.25em] text-[#E87A14] uppercase font-semibold">
            INSTANT ESTIMATOR & SITE VISIT
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
            Request a Free <span className="text-[#E87A14]">Quote & Site Visit</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Calculate your approximate roofing budget instantly and connect with our structural
            engineering team in Ravulapalem for laser site measurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Cost Estimator + Quote Form */}
          <div className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Quote Request Confirmed!
                </h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto">
                  Thank you, <span className="text-white font-semibold">{name}</span>. Your estimate
                  for <span className="text-amber-400 font-bold">{area.toLocaleString()} Sq. Ft.</span>{' '}
                  of {selectedProfile} has been logged. Our engineer will reach out on{' '}
                  <span className="text-emerald-400 font-mono">{phone}</span> shortly.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Directly on WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold"
                  >
                    Calculate Another Roof
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Live Calculator Strip */}
                <div className="rounded-2xl bg-[#070B12] border border-white/10 p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E87A14] uppercase font-semibold">
                      <Calculator className="w-4 h-4" />
                      Live Material Budget Estimator
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      ₹{matchedProduct.ratePerSqFt}/sq.ft approx
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-slate-400">Roof Area (Sq. Ft.)</span>
                      <span className="font-mono font-bold text-white text-sm">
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

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div>
                      <span className="block text-[11px] text-slate-400">
                        Estimated Material Value
                      </span>
                      <span className="text-xs text-emerald-400 font-medium">
                        JSW Authentic Mill Quality
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-display font-extrabold text-2xl sm:text-3xl text-amber-400">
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
                    <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                      Project Location / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Rajahmundry, Kakinada, Ravulapalem"
                      className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                      Required Service / Product
                    </label>
                    <select
                      value={selectedProfile}
                      onChange={(e) => setSelectedProfile(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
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
                  <label className="block font-mono text-[11px] uppercase text-slate-300 mb-1.5">
                    Message / Roof Dimensions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share roof length × width or preferred JSW color..."
                    className="w-full px-4 py-3 rounded-xl bg-[#070B12] border border-white/10 text-white text-sm focus:border-[#E87A14] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="flex-1 min-w-[200px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white font-bold text-sm shadow-lg shadow-[#E87A14]/30 hover:scale-[1.01] transition-transform inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Quote Request
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 px-5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Contact Details + Live Google Map */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-[#0D1522] border border-white/10 p-6 space-y-5">
              <h3 className="font-display font-bold text-xl text-white">Contact Information</h3>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#070B12]/70 border border-white/5 hover:border-[#E87A14]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E87A14]/15 text-[#E87A14] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-400 block">
                    Call Us Anytime
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#070B12]/70 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-400 block">
                    Factory & Office Address
                  </span>
                  <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#070B12]/70 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-400 block">
                    Business Hours
                  </span>
                  <span className="text-xs sm:text-sm text-slate-200">{COMPANY_INFO.hours}</span>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 min-h-[240px] rounded-3xl overflow-hidden border border-white/10 bg-[#0D1522] shadow-xl">
              <iframe
                title="Godavari Roofing Industries Ravulapalem Map"
                src={COMPANY_INFO.mapEmbed}
                className="w-full h-full min-h-[240px] border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
