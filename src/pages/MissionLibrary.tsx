import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaClock, FaStar, FaRocket, FaPlay } from 'react-icons/fa';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import { missionData } from '../data/curriculum';

const LOCKED_MISSIONS = [
  { title: 'Robotics Explorer', icon: '🤖', difficulty: 'Engineer', duration: '30 min', desc: 'Program robots to solve real-world challenges', color: '#8b5cf6' },
  { title: 'AI Adventure', icon: '🧠', difficulty: 'Innovator', duration: '35 min', desc: 'Build your first AI model and train it', color: '#f472b6' },
  { title: 'Solar System Lab', icon: '☀️', difficulty: 'Scientist', duration: '25 min', desc: 'Simulate planetary orbits and gravitational forces', color: '#fbbf24' },
];

const MissionLibrary: React.FC = () => {
  const { setPhase, setAIRAMessage } = useGameStore();

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage('Choose your mission, Cadet! Space Voyage is ready for launch — packed with 7 quiz challenges and 9 cosmic truth-or-bluff puzzles! 🌌', 'greeting');
    }, 800);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarFieldCanvas theme="default" />

      {/* Header */}
      <motion.div
        className="relative z-10 pt-8 pb-4 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setPhase('landing')}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-inter mb-6"
          >
            ← Back to Home
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #00d4ff, #8b5cf6)' }} />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">Mission Library</span>
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">Choose Your Mission</h1>
          <p className="text-slate-400 font-inter">Select a learning mission to begin your space exploration journey.</p>
        </div>
      </motion.div>

      {/* Missions Grid */}
      <div className="relative z-10 px-6 pb-16">
        <div className="max-w-5xl mx-auto">

          {/* FEATURED: Space Voyage */}
          <motion.div
            className="mission-card mb-8 p-8 cursor-pointer group"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.01 }}
            onClick={() => setPhase('module-overview')}
          >
            {/* FEATURED badge */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="text-xs font-orbitron font-bold text-yellow-400 glass px-3 py-1 rounded-full border border-yellow-400/30">
                🔥 FEATURED
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Icon */}
              <motion.div
                className="text-7xl filter"
                animate={{ rotate: [0, 5, -5, 0], y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                🚀
              </motion.div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-orbitron text-cyan-400 uppercase tracking-widest">Module 01</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 font-medium">Available</span>
                </div>
                <h2 className="font-orbitron text-3xl font-bold text-white mb-2">{missionData.title}</h2>
                <p className="text-slate-400 font-inter mb-4">{missionData.description}</p>

                <div className="flex flex-wrap gap-4 text-sm mb-6">
                  <div className="flex items-center gap-2 text-slate-300">
                    <FaClock className="text-cyan-400" />
                    <span>{missionData.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <FaRocket className="text-purple-400" />
                    <span>{missionData.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <FaStar className="text-yellow-400" />
                    <span>{missionData.totalXP} XP Available</span>
                  </div>
                </div>

                {/* Sections preview */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {missionData.sections.map((s) => (
                    <span key={s.id} className="text-xs glass px-3 py-1.5 rounded-lg text-slate-300 flex items-center gap-1.5">
                      <span>{s.icon}</span>
                      {s.title}
                    </span>
                  ))}
                </div>

                <motion.button
                  className="btn-primary flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPhase('module-overview')}
                >
                  <FaPlay className="text-sm" />
                  Start Mission
                </motion.button>
              </div>

              {/* Decorative planet */}
              <div className="hidden lg:block relative w-48 h-48 flex-shrink-0">
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'radial-gradient(circle at 35% 35%, #7de8e8, #3db8b8, #0d4444)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute inset-0 rounded-full" style={{
                  background: 'radial-gradient(circle at 65% 65%, transparent 40%, rgba(0,0,0,0.4))'
                }} />
                {/* Ring */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 220, height: 40 }}>
                  <svg width="220" height="40" viewBox="0 0 220 40">
                    <ellipse cx="110" cy="20" rx="105" ry="15" fill="none" stroke="rgba(0,212,255,0.3)" strokeWidth="6"/>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Locked Missions */}
          <div className="grid md:grid-cols-3 gap-6">
            {LOCKED_MISSIONS.map((mission, i) => (
              <motion.div
                key={mission.title}
                className="mission-card p-6 opacity-60 cursor-not-allowed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{ borderColor: `${mission.color}33` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{mission.icon}</span>
                  <div className="flex items-center gap-2 glass px-2 py-1 rounded-lg">
                    <FaLock className="text-slate-500 text-xs" />
                    <span className="text-xs text-slate-500 font-medium">Locked</span>
                  </div>
                </div>
                <div className="blur-[1px]">
                  <h3 className="font-orbitron font-bold text-white mb-1">{mission.title}</h3>
                  <p className="text-slate-500 text-sm font-inter mb-3">{mission.desc}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>⏱ {mission.duration}</span>
                    <span>🎯 {mission.difficulty}</span>
                  </div>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-0 rounded-full" style={{ background: `${mission.color}` }} />
                </div>
                <p className="text-xs text-slate-600 mt-2">Complete Space Voyage to unlock</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionLibrary;
