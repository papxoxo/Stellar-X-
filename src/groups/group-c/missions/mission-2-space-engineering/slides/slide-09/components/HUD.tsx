import React from 'react';
import { motion } from 'framer-motion';

interface HUDProps {
  slideIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  narrativeLines: string[];
  currentLine: number;
  activePin: number;
  onSelectPin: (pin: number) => void;
}

const USE_CASES = [
  { id: 1, name: 'Remote Village', desc: 'Connecting schools & clinics without fibre cables', icon: '🏔️' },
  { id: 2, name: 'Maritime Ships', desc: 'High-speed internet in mid-ocean waters', icon: '🚢' },
  { id: 3, name: 'Aviation Flights', desc: 'Wi-Fi at 35,000 feet altitude', icon: '✈️' },
  { id: 4, name: 'Polar Stations', desc: 'Scientific data transfer from Antarctica', icon: '❄️' },
  { id: 5, name: 'Disaster Relief', desc: 'Instant emergency comms during floods & quakes', icon: '🚨' },
];

export const HUD: React.FC<HUDProps> = ({
  slideIndex,
  totalSlides,
  onNext,
  onPrev,
  narrativeLines,
  currentLine,
  activePin,
  onSelectPin,
}) => {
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
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Slide 09 · Starlink Around the World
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

      {/* Interactive Global Use Case Selector */}
      <div className="absolute right-8 top-1/4 z-20 max-w-sm w-full">
        <div className="glass-strong p-4 rounded-2xl border border-cyan-500/30 space-y-2">
          <p className="text-cyan-400 font-orbitron font-bold uppercase tracking-wider text-[10px] mb-2">
            Select Real-World Application
          </p>

          {USE_CASES.map((uc) => {
            const isSelected = activePin === uc.id;
            return (
              <button
                key={uc.id}
                onClick={() => onSelectPin(uc.id)}
                className={`w-full p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-center gap-3 ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-xl">{uc.icon}</span>
                <div>
                  <p className="font-orbitron font-bold text-xs">{uc.name}</p>
                  <p className="text-[10px] text-slate-400 font-inter">{uc.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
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
