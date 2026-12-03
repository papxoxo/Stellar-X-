import React from 'react';
import { motion } from 'framer-motion';
import type { SlideProps } from '../types';
import { getSlideMeta } from '../manifest';

/**
 * Shown for any slide whose cinematic scene has not been implemented yet.
 *
 * Rather than a generic "under construction" card, this surfaces the slide's
 * real identity from the manifest and points at the specification that governs
 * it, so the mission is navigable end-to-end while slides are built out.
 */
const SlidePlaceholder: React.FC<SlideProps> = ({
  onNext,
  onPrev,
  slideIndex,
  totalSlides,
}) => {
  const slideNumStr = String(slideIndex).padStart(2, '0');
  const meta = getSlideMeta(slideIndex);

  return (
    <div className="w-full h-screen bg-[#020408] flex flex-col items-center justify-center relative overflow-hidden select-none">
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      {/* Centre content */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 max-w-xl text-center px-8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="w-20 h-20 rounded-2xl border border-cyan-500/30 flex items-center justify-center bg-cyan-500/5 backdrop-blur-sm text-3xl">
          {meta.icon}
        </div>

        <div>
          <p className="font-orbitron text-cyan-400/60 text-[10px] tracking-[0.4em] uppercase mb-3">
            Slide {slideNumStr} / {String(totalSlides).padStart(2, '0')} · {meta.time}
          </p>
          <h2 className="font-orbitron text-white text-3xl font-bold">{meta.title}</h2>
          <p className="font-inter text-slate-400 text-sm mt-2">{meta.coreIdea}</p>
        </div>

        <div className="glass rounded-2xl px-5 py-4 border border-cyan-500/20 w-full">
          <p className="font-orbitron text-[10px] text-cyan-400 uppercase tracking-widest font-bold mb-1">
            Interactive Simulation
          </p>
          <p className="font-inter text-slate-200 text-sm">{meta.simulation}</p>
        </div>

        <div className="space-y-1">
          <p className="font-orbitron text-white/30 text-[10px] uppercase tracking-widest">
            Scene implementation pending
          </p>
          <p className="text-cyan-500/40 text-xs font-mono">
            slides/slide-{slideNumStr}/slide-{slideNumStr}.md
          </p>
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-10 z-20">
        <button
          onClick={onPrev}
          className="px-6 py-2.5 rounded-xl font-orbitron text-xs font-bold bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-cyan-500/40 transition-all cursor-pointer"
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
          {slideIndex === totalSlides ? 'Complete Mission →' : 'Continue →'}
        </button>
      </div>
    </div>
  );
};

export default SlidePlaceholder;
