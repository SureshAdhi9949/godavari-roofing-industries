import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 550);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, delay: 0.22 } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF7F2] overflow-hidden pointer-events-none"
        >
          {/* Hangar Door Top & Bottom Curtains */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#FFFFFF] border-b border-[#E87A14]/30 blueprint-grid"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#FAF7F2] border-t border-[#E87A14]/30 blueprint-grid"
          />

          {/* Center Architectural Blueprint Crest */}
          <motion.div
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-20 flex flex-col items-center px-6 text-center"
          >
            <svg viewBox="0 0 280 110" className="w-56 h-24 mb-5 overflow-visible" fill="none">
              {/* Outer Copper Roof Pitch */}
              <motion.path
                d="M 18,75 L 140,14 L 262,75"
                stroke="#E87A14"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              {/* Inner Emerald Structural Truss */}
              <motion.path
                d="M 48,78 L 140,32 L 232,78"
                stroke="#059669"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: 'easeInOut' }}
              />
              {/* Truss Webbing */}
              <motion.path
                d="M 94,55 L 140,78 L 186,55 M 140,32 L 140,78"
                stroke="#0284C7"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
              />
              {/* Base Beam */}
              <motion.path
                d="M 24,92 L 256,92"
                stroke="#1D5288"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col items-center"
            >
              <span className="font-mono text-[10px] tracking-[0.35em] text-[#C85D09] uppercase mb-1.5">
                PRECISION STEEL ARCHITECTURE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-slate-900">
                GODAVARI <span className="text-[#D96B12]">ROOFING</span>
              </h2>
              <p className="text-[11px] tracking-[0.28em] text-emerald-700 font-semibold uppercase mt-1">
                INDUSTRIES PVT. LTD.
              </p>
              <div className="mt-4 w-44 h-1 rounded-full bg-stone-200 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#E87A14] via-amber-500 to-emerald-500"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
