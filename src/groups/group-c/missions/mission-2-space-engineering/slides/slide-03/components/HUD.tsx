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
  const [distanceCounter, setDistanceCounter] = useState(0);

  useEffect(() => {
    // Animate distance counter to 36,000 km
    let start = 0;
    const end = 35786;
    const interval = setInterval(() => {
      start += 1200;
      if (start >= end) {
        setDistanceCounter(end);
        clearInterval(interval);
      } else {
        setDistanceCounter(start);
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
            border: '1px solid rgba(0, 212, 255, 0.15)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-purple-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Slide 03 · Traditional Satellite Internet
          </span>
        </div>

        {/* Orbit Distance Gauge HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong px-5 py-3 rounded-2xl border border-purple-500/30 text-right shadow-[0_0_25px_rgba(168,85,247,0.2)]"
        >
          <p className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">
            Orbit Altitude (GEO)
          </p>
          <p className="text-2xl font-orbitron font-bold text-purple-300">
            {distanceCounter.toLocaleString()} <span className="text-sm font-normal">km</span>
          </p>
          <p className="text-[9px] text-cyan-400 font-inter">~36,000 km above sea level</p>
        </motion.div>
      </div>

      {/* Story Narrative Box */}
      <div className="absolute left-8 top-1/3 z-10 pointer-events-none max-w-md">
        {currentLine < narrativeLines.length && (
          <motion.div
            key={currentLine}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-strong p-4 rounded-2xl border border-purple-500/20"
          >
            <p className="font-inter text-slate-100 text-base leading-relaxed font-light drop-shadow-md">
              {narrativeLines[currentLine]}
            </p>
          </motion.div>
        )}
      </div>

      {/* Signal Route Explainer Box */}
      <div className="absolute right-8 bottom-24 z-10 pointer-events-none max-w-sm">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-strong p-4 rounded-2xl border border-cyan-500/20 text-xs space-y-2"
        >
          <p className="text-cyan-400 font-orbitron font-bold uppercase tracking-wider text-[10px]">
            Signal Path Steps
          </p>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px]">1</span>
            <span>Home Terminal ➔ GEO Satellite (36,000 km)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-[10px]">2</span>
            <span>GEO Satellite ➔ Earth Ground Station (36,000 km)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">3</span>
            <span>Ground Station ➔ Internet Servers & Back</span>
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
