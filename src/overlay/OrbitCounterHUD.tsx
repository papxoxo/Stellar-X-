import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  orbitCount: number;
  inShadow: boolean;
  sunrises: number;
  sunsets: number;
}

export const OrbitCounterHUD: React.FC<Props> = ({
  orbitCount,
  inShadow,
  sunrises,
  sunsets,
}) => {
  return (
    <motion.div
      className="absolute top-4 right-4 z-30 glass-strong rounded-2xl p-4 border border-cyan-500/40 shadow-[0_0_30px_rgba(0,212,255,0.2)]"
      initial={{ opacity: 0, scale: 0.9, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      style={{ width: 250 }}
    >
      {/* Header Badge */}
      <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-slate-700/50">
        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="font-orbitron text-xs font-bold text-cyan-400 uppercase tracking-widest">
          🛰️ ISS Orbit Telemetry
        </span>
      </div>

      {/* Orbit Counter */}
      <div className="font-orbitron text-sm font-bold text-white mb-2 flex justify-between items-center">
        <span>Orbit:</span>
        <span className="text-cyan-400 font-extrabold text-base">{orbitCount} / 16</span>
      </div>

      {/* Day / Night Status */}
      <div className="rounded-xl p-2.5 bg-slate-900/80 border border-slate-700/60 mb-2.5">
        <div className="font-orbitron text-xs font-bold mb-1 flex items-center gap-1.5" style={{ color: inShadow ? '#f97316' : '#eab308' }}>
          {inShadow ? '🌇 Sunset (In Shadow)' : '🌅 Sunrise (In Sunlight)'}
        </div>
        <p className="text-[11px] text-slate-300 font-inter leading-tight">
          {inShadow ? 'Earth blocks direct solar light rays' : 'Exiting Earth shadow cone into sunlight'}
        </p>
      </div>

      {/* Tally Stats */}
      <div className="grid grid-cols-2 gap-2 text-center text-xs font-orbitron">
        <div className="glass p-1.5 rounded-lg border border-yellow-500/30">
          <div className="text-[10px] text-slate-400">Sunrises</div>
          <div className="text-yellow-400 font-bold">{sunrises}</div>
        </div>
        <div className="glass p-1.5 rounded-lg border border-orange-500/30">
          <div className="text-[10px] text-slate-400">Sunsets</div>
          <div className="text-orange-400 font-bold">{sunsets}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default OrbitCounterHUD;
