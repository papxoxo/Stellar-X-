import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HUDProps {
  slideIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  showDiagnosticsButton?: boolean;
  onRunDiagnostics?: () => void;
}

const ProgressDots: React.FC<{ total: number; current: number }> = ({ total, current }) => (
  <div className="flex gap-1.5">
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        className="transition-all duration-500"
        style={{
          width: i + 1 === current ? '20px' : '6px',
          height: '6px',
          borderRadius: '3px',
          background: i + 1 === current ? '#00d4ff' : 'rgba(255,255,255,0.15)',
        }}
      />
    ))}
  </div>
);

const OutcomeTag: React.FC<{ label: string; delay: number }> = ({ label, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -8 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    className="flex items-center gap-2"
  >
    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
    <span className="text-slate-300 text-xs font-inter font-light">{label}</span>
  </motion.div>
);

const MissionBadge: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.3 }}
    className="flex items-center gap-3"
  >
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
        Mission 2 · Space Engineering
      </span>
    </div>
  </motion.div>
);

export const HUD: React.FC<HUDProps> = ({
  slideIndex,
  totalSlides,
  onNext,
  onPrev,
  showDiagnosticsButton = false,
  onRunDiagnostics,
}) => {
  const outcomes = [
    'Why internet becomes slow',
    'Terrestrial vs satellite communication',
    'Introduction to Starlink',
  ];

  return (
    <>
      {/* Top bar */}
      <div className="absolute top-6 left-0 right-0 flex items-start justify-between pl-[160px] pr-8 z-20 pointer-events-none">
        <MissionBadge />

        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="pointer-events-none"
          style={{
            background: 'rgba(2,8,20,0.7)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            padding: '14px 18px',
          }}
        >
          <p className="font-orbitron text-cyan-400 text-[10px] tracking-[0.3em] uppercase font-bold mb-2.5">
            Key Outcomes
          </p>
          <div className="flex flex-col gap-1.5">
            {outcomes.map((o, i) => (
              <OutcomeTag key={i} label={o} delay={0.5 + i * 0.12} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Diagnostics Button (Replaces Narrative Text Card) */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20">
        <AnimatePresence>
          {showDiagnosticsButton && (
            <motion.div
              initial={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <button
                onClick={onRunDiagnostics}
                className="group relative px-6 py-4 rounded-2xl overflow-hidden glass-strong border border-cyan-400/50 hover:border-cyan-400 transition-all duration-300"
              >
                {/* Button background glow */}
                <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-all duration-300" />
                <div className="absolute -inset-1 bg-cyan-400/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />
                
                <div className="relative flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-cyan-400/40 flex items-center justify-center bg-cyan-900/40 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-cyan-400 text-lg">⚡</span>
                  </div>
                  <div className="text-left">
                    <p className="font-orbitron text-cyan-400 text-[10px] tracking-widest font-bold uppercase mb-1">
                      System Analysis
                    </p>
                    <p className="font-inter text-white text-lg font-medium">
                      Run Diagnostics
                    </p>
                  </div>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between px-8 z-50 pointer-events-auto">
        <button
          onClick={onPrev}
          disabled={slideIndex === 1}
          className={`font-orbitron px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
            slideIndex === 1
              ? 'opacity-20 cursor-not-allowed text-slate-500 glass border border-slate-800'
              : 'glass text-slate-300 hover:text-white hover:border-cyan-400/50 cursor-pointer'
          }`}
        >
          ← Previous
        </button>

        <div className="flex flex-col items-center gap-2 pointer-events-none">
          <ProgressDots total={totalSlides} current={slideIndex} />
          <span className="font-orbitron text-slate-400 text-[10px] tracking-[0.3em] uppercase font-bold">
            {String(slideIndex).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-primary font-orbitron text-xs font-bold px-7 py-3 shadow-[0_0_25px_rgba(0,212,255,0.4)] flex items-center gap-2 cursor-pointer"
        >
          Skip Intro →
        </motion.button>
      </div>
    </>
  );
};

export default HUD;
