import { ArrowUp, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#F4EFE6] border-t border-stone-200 pt-16 pb-20 sm:pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-300/70">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#0B0F17] border border-stone-300 flex items-center justify-center p-1 shadow-sm">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Godavari Roofing Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-display font-extrabold text-lg text-slate-900">
                  GODAVARI <span className="text-[#D96B12]">ROOFING</span>
                </div>
                <div className="font-mono text-[10px] tracking-[0.25em] text-emerald-700 font-semibold">
                  INDUSTRIES PVT. LTD.
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Precision roofing & JSW Steel solutions across Andhra Pradesh and South India.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              {COMPANY_INFO.iso}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <a href="#hero" className="hover:text-[#D96B12] transition-colors">
                  Home Intro
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D96B12] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D96B12] transition-colors">
                  Roofing Services
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  Products Catalog
                </a>
              </li>
              <li>
                <a href="#assembly" className="hover:text-[#D96B12] transition-colors">
                  7-Step Installation
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#D96B12] transition-colors">
                  Projects Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  JSW Color Coated Sheets
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  Mangalore Tile Profile Sheets
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  C & Z Galvanized Purlins
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  Polycarbonate Skylight Sheets
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  Wind Turbo Ventilators
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D96B12] transition-colors">
                  PPGL & Galvalume Coils
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">
              Location
            </h4>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D96B12] shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#D96B12] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D96B12]" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-[#D96B12] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#D96B12] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Oversized Architectural Watermark */}
        <div className="py-8 text-center select-none pointer-events-none overflow-hidden">
          <div className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[0.14em] text-slate-900/[0.045] uppercase">
            GODAVARI ROOFING
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 {COMPANY_INFO.name} All rights reserved. JSW Official Roofing Partner.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#E87A14] text-slate-700 hover:text-white border border-stone-200 shadow-sm transition-all font-mono text-[11px] uppercase"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={`${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(
          'Hello Godavari Roofing, I would like a free quote for my roofing project.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-lg shadow-emerald-900/25 hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </footer>
  );
}
