import React from 'react';
import { motion } from 'framer-motion';

interface ComparisonChartProps {
  activeTech: number;
  onSelectTech: (index: number) => void;
}

const TECH_DATA = [
  {
    name: 'Fibre Network',
    color: '#ff8c00',
    icon: '⚡',
    medium: 'Underground Glass Cables',
    speed: 'Very Fast (< 10ms)',
    coverage: 'Cities & Urban Homes',
    limitation: 'Cannot cross oceans easily or reach remote areas without massive cost',
  },
  {
    name: 'Cellular (Mobile Towers)',
    color: '#00d4ff',
    icon: '📡',
    medium: 'Radio Towers & 4G/5G',
    speed: 'Fast (15 – 30ms)',
    coverage: 'Populated Land Areas',
    limitation: 'Requires line-of-sight to tower; fails over oceans & mountains',
  },
  {
    name: 'Satellite Internet',
    color: '#a855f7',
    icon: '🛰️',
    medium: 'Space Satellites to Ground Dishes',
    speed: 'Varies by Orbit Altitude',
    coverage: 'Global (Oceans, Skies, Deserts)',
    limitation: 'Overcomes geographic barriers entirely without cables',
  },
];

export const ComparisonChart: React.FC<ComparisonChartProps> = ({
  activeTech,
  onSelectTech,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl w-full glass-strong rounded-2xl p-5 border border-cyan-500/20 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
    >
      <p className="text-cyan-400 text-[10px] tracking-[0.3em] uppercase mb-3 font-semibold text-center">
        Interactive Comparison · Select Technology
      </p>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {TECH_DATA.map((t, idx) => {
          const isSelected = activeTech === idx + 1 || (activeTech === 0 && idx === 0);
          return (
            <button
              key={idx}
              onClick={() => onSelectTech(idx + 1)}
              className={`py-2 px-3 rounded-xl text-xs font-orbitron font-bold transition-all flex items-center justify-center gap-1.5 ${
                isSelected
                  ? 'bg-slate-800 text-white border border-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <span>{t.icon}</span>
              <span className="truncate">{t.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected tech info card */}
      {(() => {
        const info = TECH_DATA[(activeTech === 0 ? 1 : activeTech) - 1];
        return (
          <motion.div
            key={info.name}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2 text-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-orbitron font-bold text-sm text-white" style={{ color: info.color }}>
                {info.icon} {info.name}
              </span>
              <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800">
                {info.speed}
              </span>
            </div>
            <p className="text-slate-300 font-inter">
              <strong className="text-slate-400">Medium:</strong> {info.medium}
            </p>
            <p className="text-slate-300 font-inter">
              <strong className="text-slate-400">Reach:</strong> {info.coverage}
            </p>
            <p className="text-cyan-300/90 font-inter bg-cyan-950/30 p-2 rounded border border-cyan-500/20">
              💡 {info.limitation}
            </p>
          </motion.div>
        );
      })()}
    </motion.div>
  );
};
