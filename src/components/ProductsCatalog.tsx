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
    <section id="products" className="relative py-20 sm:py-28 bg-[#070B12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#E87A14] uppercase font-semibold">
            ROOFING SHEET & STEEL CATALOG
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
            Explore Our <span className="text-[#E87A14]">Premium Sheet Profiles</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Click any finish color swatch to preview material aesthetics, or open full technical
            engineering specifications.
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
                    : 'text-slate-400 bg-white/[0.03] border border-white/10 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="productCatPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E87A14] to-amber-500 shadow-[0_0_20px_rgba(232,122,20,0.45)]"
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
                  className="group relative rounded-3xl bg-[#0D1522] border border-white/10 hover:border-[#E87A14]/45 overflow-hidden flex flex-col transition-all duration-300 shadow-xl"
                >
                  {/* Visual Studio Pedestal */}
                  <div className="relative h-60 bg-[#070B12] flex items-center justify-center p-6 overflow-hidden border-b border-white/5">
                    <div
                      className="absolute inset-0 opacity-25 transition-colors duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 55%, ${activeColor.hex}, transparent 68%)`,
                      }}
                    />
                    <img
                      src={product.image}
                      alt={product.name}
                      className="relative z-10 max-h-48 w-auto object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_18px_25px_rgba(0,0,0,0.7)]"
                    />
                    <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#0D1522]/90 border border-white/10 text-amber-400">
                        {product.category}
                      </span>
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-lg bg-[#0D1522]/85 border border-white/10 text-slate-300">
                        {product.thickness}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#E87A14] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-2 mb-4 flex-1">
                      {product.description}
                    </p>

                    {/* Interactive Color Swatches */}
                    <div className="mb-5 p-3 rounded-2xl bg-[#070B12]/70 border border-white/5">
                      <div className="flex items-center justify-between text-[11px] mb-2">
                        <span className="text-slate-400">Finish Swatch:</span>
                        <span className="font-mono text-white font-semibold">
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
                            className={`w-6 h-6 rounded-full transition-all ${
                              idx === colorIdx
                                ? 'ring-2 ring-white ring-offset-2 ring-offset-[#070B12] scale-110'
                                : 'opacity-70 hover:opacity-100'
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
                        className="py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#E87A14]" />
                        View Specs
                      </button>
                      <button
                        onClick={() => onOpenQuote(product.name)}
                        className="py-2.5 px-3 rounded-xl bg-[#E87A14] hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1 shadow-lg shadow-[#E87A14]/25 transition-all"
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
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D1522] border border-white/15 p-6 sm:p-8 shadow-2xl"
            >
              <button
                onClick={() => setSpecProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="font-mono text-[10px] tracking-[0.22em] text-[#E87A14] uppercase">
                TECHNICAL DATASHEET • {specProduct.category}
              </span>
              <h3 className="font-display font-bold text-2xl text-white mt-1 mb-4 pr-8">
                {specProduct.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="rounded-2xl bg-[#070B12] border border-white/10 p-6 flex items-center justify-center">
                  <img
                    src={specProduct.image}
                    alt={specProduct.name}
                    className="max-h-48 object-contain"
                  />
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {specProduct.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-400/20 px-3 py-2 rounded-xl">
                    <Ruler className="w-4 h-4" />
                    Gauge / Spec: {specProduct.thickness}
                  </div>
                  <div className="space-y-2">
                    {specProduct.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  JSW Steel Authentic Mill Certificate Included
                </span>
                <button
                  onClick={() => {
                    const name = specProduct.name;
                    setSpecProduct(null);
                    onOpenQuote(name);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E87A14] to-amber-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg"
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
