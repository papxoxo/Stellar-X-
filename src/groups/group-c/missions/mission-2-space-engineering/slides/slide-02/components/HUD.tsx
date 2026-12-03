import React from 'react';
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
  return (
    <>
      {/* Top Header */}
      <div className="absolute top-6 left-0 right-0 flex items-start justify-between pl-[160px] pr-8 z-10 pointer-events-none">
        <div
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl"
          style={{
            background: 'rgba(2,8,20,0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0, 212, 255, 0.25)',
          }}
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-orbitron text-cyan-400 text-xs tracking-[0.25em] uppercase font-bold">
            Slide 02 · The Internet Race
          </span>
        </div>
      </div>

      {/* Narrative Panel */}
      <div className="absolute left-8 top-1/3 z-10 pointer-events-none max-w-md">
        {currentLine < narrativeLines.length && (
          <motion.div
            key={currentLine}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="glass-strong p-5 rounded-3xl border border-cyan-500/25 shadow-[0_0_40px_rgba(0,0,0,0.6)]"
          >
            <p className="font-inter text-slate-100 text-base leading-relaxed font-normal">
              {narrativeLines[currentLine]}
            </p>
          </motion.div>
        )}
      </div>

      {/* Bottom Navigation controls */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between px-8 z-50 pointer-events-auto">
        <button
          onClick={onPrev}
          className="font-orbitron glass px-6 py-2.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all cursor-pointer"
        >
          ← Previous
        </button>

        <div className="flex flex-col items-center gap-2 pointer-events-none">
          <div className="flex gap-1.5">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <div
                key={i}
                className="transition-all duration-300"
                style={{
                  width: i + 1 === slideIndex ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i + 1 === slideIndex ? '#00d4ff' : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
          <span className="font-orbitron text-slate-400 text-[10px] tracking-[0.3em] uppercase font-bold">
            {String(slideIndex).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-primary font-orbitron text-xs font-bold px-7 py-3 shadow-[0_0_25px_rgba(0,212,255,0.4)] cursor-pointer"
        >
          Continue →
        </motion.button>
      </div>
    </>
  );
};
