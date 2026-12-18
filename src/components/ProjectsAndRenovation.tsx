import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowLeftRight, X, Sparkles } from 'lucide-react';
import { PROJECTS, COMPANY_INFO, ProjectItem } from '../data/roofingData';

const PROJECT_CATS = ['All', 'Residential', 'Industrial', 'Commercial'] as const;

export function ProjectsAndRenovation() {
  const [sliderPos, setSliderPos] = useState(52);
  const [filter, setFilter] = useState<(typeof PROJECT_CATS)[number]>('All');
  const [lightbox, setLightbox] = useState<ProjectItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, pct)));
  };

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-14 sm:py-20 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#C85D09] uppercase font-semibold">
            OUR PORTFOLIO
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-2">
            Completed <span className="text-[#D96B12]">Roofing Projects</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Compare before/after roof transformations and explore completed work across AP.
          </p>
        </div>

        {/* Before / After Interactive Transformation Slider */}
        <div className="mb-12 rounded-3xl bg-white border border-stone-200 p-4 sm:p-6 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D96B12]" />
              <span className="font-display font-bold text-base sm:text-lg text-slate-900">
                Roof Renovation Transformation
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Drag to Compare Old vs New Roof
            </span>
          </div>

          <div
            ref={containerRef}
            onMouseMove={(e) => {
              if (e.buttons === 1) updateSlider(e.clientX);
            }}
            onClick={(e) => updateSlider(e.clientX)}
            onTouchMove={(e) => updateSlider(e.touches[0].clientX)}
            className="relative h-64 sm:h-96 rounded-2xl overflow-hidden select-none cursor-ew-resize border border-stone-200"
          >
            {/* After Image (Full width underneath) */}
            <img
              src={COMPANY_INFO.heroImage}
              alt="New JSW Indradhanush+ Tile Roof"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-emerald-600/95 backdrop-blur-md text-white font-mono text-[9px] sm:text-[11px] font-bold shadow-sm">
              <span className="sm:hidden">AFTER: JSW Roof</span>
              <span className="hidden sm:inline">AFTER: New JSW Indradhanush+ Roof</span>
            </span>

            {/* Before Image (Clipped cleanly with clipPath so mobile/desktop proportions never warp) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={COMPANY_INFO.beforeAsbestosImage}
                alt="Old Leaky Asbestos Roof"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-slate-900/90 backdrop-blur-md text-white font-mono text-[9px] sm:text-[11px] font-bold border border-white/15 whitespace-nowrap shadow-sm">
                <span className="sm:hidden">BEFORE: Asbestos</span>
                <span className="hidden sm:inline">BEFORE: Old Leaky Asbestos Roof</span>
              </span>
            </div>

            {/* Slider Handle Line */}
            <div
              className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_15px_rgba(0,0,0,0.45)] z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#E87A14] border-2 border-white shadow-xl flex items-center justify-center text-white">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {PROJECT_CATS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 bg-white border border-stone-200 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectCatPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E87A14] to-[#D96B12] shadow-md shadow-orange-900/15"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setLightbox(proj)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-stone-200 hover:border-[#E87A14]/50 transition-all shadow-sm hover:shadow-xl flex flex-col"
              >
                <div className="relative h-60 overflow-hidden bg-stone-100">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-black/20" />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-stone-200 font-mono text-[10px] uppercase tracking-wider text-[#C85D09] font-semibold shadow-sm">
                    {proj.category}
                  </span>

                  <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 font-mono text-xs text-white font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#FF9E3D]" />
                    {proj.location}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#D96B12] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                    {proj.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-200 font-mono text-[11px] text-emerald-700 font-medium">
                    {proj.specs}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-stone-200 shadow-2xl"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-white/90 text-slate-800 hover:bg-[#E87A14] hover:text-white shadow-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[420px] object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#C85D09] font-semibold mb-1">
                  <span>{lightbox.category}</span>
                  <span>•</span>
                  <span>{lightbox.location}</span>
                  <span>•</span>
                  <span className="text-emerald-700">{lightbox.specs}</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900">{lightbox.title}</h3>
                <p className="text-slate-600 text-sm mt-2">{lightbox.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
