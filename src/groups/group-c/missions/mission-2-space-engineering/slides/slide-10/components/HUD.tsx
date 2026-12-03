import React, { useState } from 'react';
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
  const [userChoice, setUserChoice] = useState<'giant' | 'constellation' | null>(null);

  return (
    <>
      {/* Top Header */}
      <div className="absolute top-6 left-0 right-0 flex items-start justify-between pl-[160px] pr-8 z-10 pointer-events-none">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{
            background: 'rgba(2,8,20,0.65)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0, 212, 255, 0.2)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Slide 10 · Engineering Reflection
          </span>
        </div>
      </div>

      {/* Story Narrative Box */}
      <div className="absolute left-8 top-1/4 z-10 pointer-events-none max-w-md">
        {currentLine < narrativeLines.length && (
          <motion.div
            key={currentLine}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-strong p-4 rounded-2xl border border-cyan-500/20"
          >
            <p className="font-inter text-slate-100 text-base leading-relaxed font-light drop-shadow-md">
              {narrativeLines[currentLine]}
            </p>
          </motion.div>
        )}
      </div>

      {/* Interactive Systems Engineer Question Card */}
      <div className="absolute right-8 top-1/4 z-20 max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong p-6 rounded-3xl border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)] space-y-4"
        >
          <div>
            <span className="text-[10px] font-orbitron text-emerald-400 uppercase tracking-widest block mb-1">
              Systems Engineering Challenge
            </span>
            <h3 className="font-orbitron text-base font-bold text-white leading-snug">
              If you were designing India's next satellite internet system...
            </h3>
            <p className="text-slate-300 text-xs font-inter mt-1">
              Which architectural design choice would you select?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setUserChoice('giant')}
              className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                userChoice === 'giant'
                  ? 'bg-purple-500/20 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <p className="font-orbitron font-bold text-xs text-purple-300">1 Giant Satellite</p>
              <p className="text-[10px] text-slate-400 font-inter mt-1">Single geostationary orbit payload</p>
            </button>

            <button
              onClick={() => setUserChoice('constellation')}
              className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                userChoice === 'constellation'
                  ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <p className="font-orbitron font-bold text-xs text-cyan-300">Thousands Small LEO</p>
              <p className="text-[10px] text-slate-400 font-inter mt-1">Distributed constellation network</p>
            </button>
          </div>

          {userChoice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-inter"
            >
              💡 <strong>Engineering Insight:</strong> {userChoice === 'constellation' ? 'Great choice! Thousands of small LEO satellites yield ultra-low latency, fault tolerance, and scalable coverage.' : 'Interesting! While a single GEO satellite is simpler to launch once, it suffers high latency (600ms) and single-point-of-failure risk.'}
            </motion.div>
          )}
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
                background: i + 1 === slideIndex ? '#10b981' : 'rgba(255,255,255,0.12)',
              }}
            />
          ))}
        </div>

        <button
          onClick={onNext}
          className="px-8 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all cursor-pointer flex items-center gap-2"
        >
          <span>Complete Mission 🏅</span>
        </button>
      </div>
    </>
  );
};
