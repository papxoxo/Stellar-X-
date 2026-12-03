import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface HUDProps {
  slideIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  narrativeLines: string[];
  currentLine: number;
}

export const HUD: React.FC<HUDProps> = ({
  slideIndex,
  totalSlides,
  onNext,
  onPrev,
  narrativeLines,
  currentLine,
}) => {
  const [latencyValue, setLatencyValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 15;
      if (current >= 600) {
        setLatencyValue(600);
        clearInterval(interval);
      } else {
        setLatencyValue(current);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Header */}
      <div className="absolute top-6 left-0 right-0 flex items-start justify-between pl-[160px] pr-8 z-10 pointer-events-none">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{
            background: 'rgba(2,8,20,0.65)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 75, 75, 0.3)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          <span className="text-red-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Slide 04 · Why Traditional Satellite Internet Feels Slow
          </span>
        </div>

        {/* Latency Meter HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong px-5 py-3 rounded-2xl border border-red-500/30 text-right shadow-[0_0_25px_rgba(239,68,68,0.2)]"
        >
          <p className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">
            Round-Trip Latency (GEO)
          </p>
          <p className="text-3xl font-orbitron font-bold text-red-400">
            {latencyValue} <span className="text-sm font-normal">ms</span>
          </p>
          <p className="text-[9px] text-red-300/80 font-inter">Noticeable ~0.6 second lag per click</p>
        </motion.div>
      </div>

      {/* Narrative Box */}
      <div className="absolute left-8 top-1/3 z-10 pointer-events-none max-w-md">
        {currentLine < narrativeLines.length && (
          <motion.div
            key={currentLine}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-strong p-4 rounded-2xl border border-red-500/20"
          >
            <p className="font-inter text-slate-100 text-base leading-relaxed font-light drop-shadow-md">
              {narrativeLines[currentLine]}
            </p>
          </motion.div>
        )}
      </div>

      {/* Interactive Latency Bar Graph */}
      <div className="absolute right-8 bottom-24 z-10 pointer-events-none max-w-sm w-full">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-strong p-5 rounded-2xl border border-slate-700/80 space-y-4"
        >
          <p className="text-cyan-400 font-orbitron font-bold uppercase tracking-wider text-[10px]">
            Latency Comparison (Lower is Faster)
          </p>

          {/* Fibre */}
          <div>
            <div className="flex justify-between text-xs font-orbitron mb-1 text-slate-300">
              <span>Fibre Optics</span>
              <span className="text-orange-400 font-bold">10 ms</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full w-[3%]" />
            </div>
          </div>

          {/* Starlink LEO */}
          <div>
            <div className="flex justify-between text-xs font-orbitron mb-1 text-slate-300">
              <span>Starlink (LEO ~550 km)</span>
              <span className="text-cyan-400 font-bold">25 ms</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full w-[8%]" />
            </div>
          </div>

          {/* Traditional GEO */}
          <div>
            <div className="flex justify-between text-xs font-orbitron mb-1 text-slate-300">
              <span>Traditional Satellite (GEO ~36,000 km)</span>
              <span className="text-red-400 font-bold">600 ms</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div className="bg-red-500 h-full w-[95%]" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between px-8 z-50 pointer-events-auto">
        <button
          onClick={onPrev}
          className="px-6 py-2.5 rounded-xl font-orbitron text-xs font-bold bg-white/5 border border-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
        >
          ← Previous
        </button>

        <div className="flex gap-1.5">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div
              key={i}
              className="transition-all duration-300"
              style={{
                width: i + 1 === slideIndex ? '16px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: i + 1 === slideIndex ? '#00d4ff' : 'rgba(255,255,255,0.12)',
              }}
            />
          ))}
        </div>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all cursor-pointer"
        >
          Continue →
        </button>
      </div>
    </>
  );
};
