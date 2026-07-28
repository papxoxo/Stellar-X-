import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaBrain, FaBolt, FaMedal, FaChevronRight } from 'react-icons/fa';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import { missionData } from '../data/curriculum';

const SECTION_ICONS: Record<number, React.ReactNode> = {
  1: <FaRocket className="text-cyan-400 text-2xl" />,
  2: <FaBrain className="text-purple-400 text-2xl" />,
  3: <FaBolt className="text-yellow-400 text-2xl" />,
  4: <FaMedal className="text-amber-400 text-2xl" />,
};

const ModuleOverview: React.FC = () => {
  const { setPhase, setAIRAMessage, startMission } = useGameStore();

  useEffect(() => {
    setAIRAMessage('This is your Space Voyage module overview, Cadet! We have 4 sections. Start with the Introduction, then tackle the Quiz Challenge and Truth or Bluff rounds! Ready? 🌟', 'explain');
  }, []);

  const handleStart = () => {
    startMission();
    setPhase('introduction');
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarFieldCanvas theme="default" />

      <div className="relative z-10 px-6 py-8 max-w-3xl mx-auto">
        <button
          onClick={() => setPhase('mission-library')}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-inter mb-6"
        >
          ← Mission Library
        </button>

        {/* Mission Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.div
            className="text-6xl mb-4 inline-block"
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🚀
          </motion.div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, #00d4ff)' }} />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">Space Voyage</span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, #00d4ff)' }} />
          </div>
          <h1 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-3">{missionData.title}</h1>
          <p className="text-slate-400 font-inter max-w-md mx-auto">{missionData.subtitle}</p>

          {/* Stats pills */}
          <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
            {[
              { icon: '⚡', val: `${missionData.totalXP} XP`, color: '#fbbf24' },
              { icon: '⏱', val: missionData.duration, color: '#00d4ff' },
              { icon: '🎯', val: missionData.difficulty, color: '#8b5cf6' },
              { icon: '🏅', val: 'Badge', color: '#22c55e' },
            ].map(({ icon, val, color }) => (
              <div
                key={val}
                className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm"
                style={{ borderColor: `${color}33` }}
              >
                <span>{icon}</span>
                <span className="font-orbitron font-semibold" style={{ color }}>{val}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mission Progress */}
        <motion.div
          className="glass rounded-2xl p-5 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-orbitron text-sm text-slate-300">Mission Progress</span>
            <span className="font-orbitron text-sm text-cyan-400">0%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '0%' }} />
          </div>
        </motion.div>

        {/* Sections */}
        <div className="space-y-4 mb-10">
          {missionData.sections.map((section, i) => (
            <motion.div
              key={section.id}
              className="section-holo rounded-2xl p-5 cursor-pointer group"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ x: 8 }}
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 glass">
                  {SECTION_ICONS[section.id]}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-orbitron text-xs text-slate-500 uppercase tracking-wider">Section {section.id}</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-lg">{section.title}</h3>
                  <p className="text-slate-400 text-sm font-inter mt-1">{section.subtitle}</p>
                </div>

                <motion.div
                  className="text-slate-500 group-hover:text-cyan-400 transition-colors"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <FaChevronRight />
                </motion.div>
              </div>

              {/* Particle dots */}
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: section.id === 2 ? 7 : section.id === 3 ? 9 : 4 }).map((_, j) => (
                  <div
                    key={j}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: j < 0 ? '#22c55e' : 'rgba(255,255,255,0.15)' }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Start Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            className="btn-primary text-lg px-12 py-4 flex items-center gap-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
          >
            <FaRocket />
            Start Mission
          </motion.button>
          <p className="text-slate-600 text-xs font-inter mt-3">Your progress is saved automatically</p>
        </motion.div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default ModuleOverview;
