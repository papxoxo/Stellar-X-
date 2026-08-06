import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaTools } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

const MissionPlaceholder: React.FC = () => {
  const { setPhase, setAIRAMessage, getCurrentMission } = useGameStore();

  const currentMission = getCurrentMission();
  const missionConfig = currentMission.config;

  useEffect(() => {
    setAIRAMessage(
      `Cadet! ${missionConfig.title} is currently under active development. Check back soon for brand-new interactive challenges! 🚀`,
      'explain'
    );
  }, [missionConfig.title, setAIRAMessage]);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-6">
      <StarFieldCanvas theme="default" />

      {/* Main Container */}
      <div className="relative z-10 max-w-2xl w-full text-center">
        <motion.div
          className="glass-strong rounded-3xl p-8 md:p-12 border border-cyan-500/30 shadow-[0_0_50px_rgba(0,212,255,0.15)]"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          {/* Icon Badge */}
          <motion.div
            className="w-20 h-20 mx-auto rounded-3xl glass flex items-center justify-center text-4xl mb-6 text-cyan-400 border border-cyan-400/40"
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {missionConfig.icon || '🚀'}
          </motion.div>

          <span className="text-xs font-orbitron font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 uppercase tracking-widest mb-3 inline-block">
            {missionConfig.difficulty}
          </span>

          <h1 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-2">
            {missionConfig.title}
          </h1>

          <p className="text-slate-400 font-orbitron text-sm mb-6">
            {missionConfig.subtitle}
          </p>

          <div className="glass rounded-2xl p-6 mb-8 border border-slate-700/60">
            <div className="flex items-center justify-center gap-3 text-amber-400 text-lg font-orbitron font-bold mb-2">
              <FaTools className="text-xl" /> Coming Soon
            </div>
            <p className="text-slate-300 text-sm font-inter leading-relaxed">
              This mission is currently under active development. More space adventures, simulations, and challenges are arriving soon.
            </p>
          </div>

          <button
            onClick={() => setPhase('mission-library')}
            className="btn-primary px-8 py-3.5 text-sm font-orbitron font-bold inline-flex items-center gap-2"
          >
            <FaArrowLeft /> Return to Mission Library
          </button>
        </motion.div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionPlaceholder;
