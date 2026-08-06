import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCode, FaSatellite, FaTerminal, FaAtom } from 'react-icons/fa';
import StarFieldCanvas from '../../../../frontend/components/StarFieldCanvas';
import AIRAAssistant from '../../../../frontend/components/AIRAAssistant';

interface CodingLabProps {
  onBack: () => void;
}

export const CodingLabPlaceholder: React.FC<CodingLabProps> = ({ onBack }) => {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-[#020408] px-6 py-12">
      <StarFieldCanvas theme="default" />

      {/* Background Holographic Grid Effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.2) 0%, transparent 60%), linear-gradient(0deg, transparent 95%, rgba(0,212,255,0.3) 100%), linear-gradient(90deg, transparent 95%, rgba(0,212,255,0.3) 100%)',
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          className="font-orbitron text-xs font-bold glass px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all flex items-center gap-2 mb-6 cursor-pointer"
        >
          <FaArrowLeft />
          Back to Mission Completion
        </button>

        {/* Holographic Terminal Box */}
        <div className="glass-strong rounded-3xl p-8 md:p-10 border border-cyan-500/40 shadow-[0_0_60px_rgba(0,212,255,0.2)] text-left relative overflow-hidden">
          {/* Top Terminal Bar */}
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-cyan-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 text-lg shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                <FaCode />
              </div>
              <div>
                <span className="font-orbitron text-[10px] text-cyan-400 uppercase tracking-widest block font-bold">
                  Stellar-X Engine · Dev Portal
                </span>
                <h2 className="font-orbitron text-xl font-bold text-white">Space Coding Lab</h2>
              </div>
            </div>
            <span className="font-orbitron text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-full font-bold">
              ⚡ Under Development
            </span>
          </div>

          {/* Terminal Blueprint Hologram */}
          <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800 font-mono text-xs text-cyan-300 space-y-3 mb-6 relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-500 border-b border-slate-800/80 pb-2 text-[10px]">
              <span className="flex items-center gap-1.5"><FaTerminal /> starlink_constellation_sim.ts</span>
              <span>v0.9.4-alpha</span>
            </div>
            <div className="space-y-1 text-slate-300">
              <p className="text-emerald-400">// Initialize orbital constellation parameters</p>
              <p><span className="text-purple-400">const</span> constellation = <span className="text-purple-400">new</span> <span className="text-yellow-300">SatelliteMesh</span>({`{ count: 6000, orbit: 'LEO' }`});</p>
              <p><span className="text-purple-400">const</span> ISL_lasers = constellation.<span className="text-blue-300">connectOpticalLinks</span>({`{ speed: '100Gbps' }`});</p>
              <p className="text-cyan-400 animate-pulse">// Compiling space communication routing protocols...</p>
            </div>
          </div>

          {/* Explanation Text */}
          <div className="space-y-3 mb-8">
            <h3 className="font-orbitron text-lg font-bold text-white flex items-center gap-2">
              <FaSatellite className="text-cyan-400" />
              Build Your Own Satellite Network
            </h3>
            <p className="font-inter text-slate-300 text-sm leading-relaxed">
              Soon you will write algorithms to route packets through orbiting satellite networks, balance constellation traffic, and simulate real-time fault tolerance inspired by Starlink!
            </p>
          </div>

          {/* Action button */}
          <button
            onClick={onBack}
            className="w-full btn-primary py-3.5 font-orbitron font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,212,255,0.35)] cursor-pointer"
          >
            <FaArrowLeft />
            Return to Mission Completion
          </button>
        </div>
      </motion.div>

      <AIRAAssistant />
    </div>
  );
};

export default CodingLabPlaceholder;
