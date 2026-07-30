import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLock } from 'react-icons/fa';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

const ALL_MISSIONS = [
  {
    id: 'space-voyage',
    title: 'Stellar Voyage',
    subtitle: 'Mars • Moon • Sun',
    icon: '🚀',
    difficulty: '⭐⭐ Intermediate',
    duration: '20 min',
    desc: 'Explore space physics, light travel speed, solar coronas, and the ISS orbital mechanics!',
    color: '#00d4ff',
    isUnlocked: true,
  },
  {
    id: 'solar-system',
    title: 'Solar System Lab',
    subtitle: 'Planets & Orbits',
    icon: '🪐',
    difficulty: '⭐ Beginner',
    duration: '25 min',
    desc: 'Simulate planetary orbits, gravitational pulls, and planetary atmospheres in 3D.',
    color: '#8b5cf6',
    isUnlocked: false,
  },
  {
    id: 'chandrayaan',
    title: 'Chandrayaan Explorer',
    subtitle: 'Lunar Landing',
    icon: '🌕',
    difficulty: '⭐⭐⭐ Advanced',
    duration: '30 min',
    desc: 'Navigate lunar descent trajectories and land safely at Shiv Shakti Point on the Moon.',
    color: '#f472b6',
    isUnlocked: false,
  },
  {
    id: 'black-holes',
    title: 'Black Holes & Deep Space',
    subtitle: 'General Relativity',
    icon: '☄️',
    difficulty: '⭐⭐⭐ Expert',
    duration: '35 min',
    desc: 'Warp spacetime, study event horizons, and master gravitational time dilation.',
    color: '#fbbf24',
    isUnlocked: false,
  },
];

const MissionLibrary: React.FC = () => {
  const { setPhase, setAIRAMessage, getProgressPercent } = useGameStore();

  const progressPercent = getProgressPercent();
  const hasStarted = progressPercent > 0;

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage(
        hasStarted
          ? `Welcome to All Missions, Cadet! Select Stellar Voyage (${progressPercent}% progress) to open Mission Control! 🚀`
          : 'Welcome to All Missions! Select a space mission to inspect its blueprint in Mission Control! 🌌',
        'greeting'
      );
    }, 600);
  }, [hasStarted, progressPercent, setAIRAMessage]);

  const handleSelectMission = (missionId: string) => {
    if (missionId === 'space-voyage') {
      setPhase('module-overview');
    }
  };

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
            className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-bold mb-6"
          >
            ⬅ Back to Home
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #00d4ff, #8b5cf6)' }} />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">All Missions</span>
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">All Space Missions</h1>
          <p className="text-slate-400 font-inter">Explore the space curriculum and select a mission to enter Mission Control.</p>
        </div>
      </motion.div>

      {/* Missions Grid */}
      <div className="relative z-10 px-6 pb-16">
        <div className="max-w-5xl mx-auto space-y-6">

          {ALL_MISSIONS.map((mission, idx) => (
            <motion.div
              key={mission.id}
              className={`p-6 md:p-8 rounded-3xl border transition-all ${
                mission.isUnlocked
                  ? 'glass-strong border-cyan-500/50 shadow-[0_0_35px_rgba(0,212,255,0.2)] cursor-pointer hover:border-cyan-400 group'
                  : 'glass border-slate-800/80 opacity-60 cursor-not-allowed'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: mission.isUnlocked ? 1 : 0.6, y: 0 }}
              transition={{ delay: 0.1 * idx, type: 'spring', stiffness: 200 }}
              onClick={() => mission.isUnlocked && handleSelectMission(mission.id)}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start md:items-center gap-5">
                  <div className="text-5xl md:text-6xl filter drop-shadow-md">
                    {mission.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-orbitron text-2xl font-bold text-white">{mission.title}</h3>
                      {mission.isUnlocked ? (
                        <span className="text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                          {progressPercent === 100 ? '✅ Completed (100%)' : hasStarted ? `▶ In Progress (${progressPercent}%)` : '🚀 Ready'}
                        </span>
                      ) : (
                        <span className="text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1">
                          <FaLock className="text-[9px]" /> Locked
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm font-inter mb-3 max-w-xl">{mission.desc}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-400 font-orbitron">
                      <span>⏱ {mission.duration}</span>
                      <span>🎯 {mission.difficulty}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                  {mission.isUnlocked ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectMission(mission.id);
                      }}
                      className="btn-primary px-6 py-3 text-xs font-orbitron font-bold flex items-center gap-2"
                    >
                      {hasStarted ? 'Continue →' : 'Select Mission →'}
                    </button>
                  ) : (
                    <span className="text-xs font-orbitron text-slate-500 glass px-4 py-2 rounded-xl border border-slate-800">
                      Unlocks after Stellar Voyage
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionLibrary;
