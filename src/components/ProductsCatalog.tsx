import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Layers, ArrowUpRight, X, ShieldCheck, Ruler } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/roofingData';

interface ProductsCatalogProps {
  onOpenQuote: (defaultProduct?: string) => void;
}

const CATEGORIES = [
  'All',
  'Color Coated',
  'Tile Profile',
  'Structural Steel',
  'Polycarbonate',
  'Ventilation',
  'Raw Steel Coils',
];

export function ProductsCatalog({ onOpenQuote }: ProductsCatalogProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});
  const [specProduct, setSpecProduct] = useState<ProductItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="relative py-14 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
            ROOFING SHEET & STEEL CATALOG
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
            Explore Our <span className="text-[#D96B12]">Premium Sheet Profiles</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Select a color swatch or open technical specs.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 bg-[#FAF7F2] border border-stone-200 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="productCatPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E87A14] to-[#D96B12] shadow-md shadow-orange-900/15"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => {
              const colorIdx = selectedColors[product.id] ?? 0;
              const activeColor = product.colors[colorIdx] || product.colors[0];

              return (
                <motion.article
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="group relative rounded-3xl bg-[#FAF7F2] border border-stone-200 hover:border-[#E87A14]/50 overflow-hidden flex flex-col transition-all duration-300 shadow-sm hover:shadow-xl"
                >
                  {/* Full-Bleed Product Visual Frame */}
                  <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden border-b border-stone-200">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-15 transition-colors duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 85%, ${activeColor.hex}, transparent 65%)`,
                      }}
                    />
                    <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm border border-stone-200 text-[#C85D09] font-semibold shadow-sm">
                        {product.category}
                      </span>
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm border border-stone-200 text-slate-700 font-medium shadow-sm">
                        {product.thickness}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#D96B12] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2 mb-4 flex-1">
                      {product.description}
                    </p>

                    {/* Interactive Color Swatches */}
                    <div className="mb-5 p-3 rounded-2xl bg-white border border-stone-200">
                      <div className="flex items-center justify-between text-[11px] mb-2">
                        <span className="text-slate-500">Finish Swatch:</span>
                        <span className="font-mono text-slate-900 font-semibold">
                          {activeColor.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {product.colors.map((c, idx) => (
                          <button
                            key={c.name}
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: idx }))
                            }
                            title={c.name}
                            className={`w-6 h-6 rounded-full border border-stone-300 transition-all ${
                              idx === colorIdx
                                ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-white scale-110'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => setSpecProduct(product)}
                        className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#F4EFE6] border border-stone-200 text-xs font-semibold text-slate-800 inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#D96B12]" />
                        View Specs
                      </button>
                      <button
                        onClick={() => onOpenQuote(product.name)}
                        className="py-2.5 px-3 rounded-xl bg-[#E87A14] hover:bg-[#D96B12] text-white text-xs font-bold inline-flex items-center justify-center gap-1 shadow-md shadow-orange-900/15 transition-all"
                      >
                        Get Quote
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Technical Datasheet Modal */}
      <AnimatePresence>
        {specProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpecProduct(null)}
            className="fixed inset-0 z-[80] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-2xl"
            >
              <button
                onClick={() => setSpecProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-[#F4EFE6] hover:bg-stone-200 text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="font-mono text-[10px] tracking-[0.22em] text-[#C85D09] uppercase font-semibold">
                TECHNICAL DATASHEET • {specProduct.category}
              </span>
              <h3 className="font-display font-bold text-2xl text-slate-900 mt-1 mb-4 pr-8">
                {specProduct.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="rounded-2xl aspect-[4/3] bg-stone-100 border border-stone-200 overflow-hidden">
                  <img
                    src={specProduct.image}
                    alt={specProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {specProduct.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl font-medium">
                    <Ruler className="w-4 h-4 text-[#D96B12]" />
                    Gauge / Spec: {specProduct.thickness}
                  </div>
                  <div className="space-y-2">
                    {specProduct.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs sm:text-sm text-slate-800">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  JSW Steel Authentic Mill Certificate Included
                </span>
                <button
                  onClick={() => {
                    const name = specProduct.name;
                    setSpecProduct(null);
                    onOpenQuote(name);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E87A14] to-[#D96B12] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-orange-900/15"
                >
                  Request Price Quote
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
