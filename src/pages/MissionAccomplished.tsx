import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaStar, FaRedo, FaRocket, FaClock, FaBullseye, FaFire, FaAward } from 'react-icons/fa';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import Confetti from '../components/Confetti';
import { audio } from '../utils/audio';

const MissionAccomplished: React.FC = () => {
  const {
    xp, accuracy, streak, startTime, badges, resetMission, setPhase, setAIRAMessage
  } = useGameStore();

  const [displayXP, setDisplayXP] = useState(0);
  const [stars, setStars] = useState(0);

  const durationSec = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
  const mins = Math.floor(durationSec / 60);
  const secs = durationSec % 60;
  const timeFormatted = `${mins}m ${secs}s`;

  useEffect(() => {
    // Play celebration audio sequence
    audio.missionComplete();
    audio.celebrate();

    // Calculate stars
    let earnedStars = 1;
    if (accuracy >= 60) earnedStars = 2;
    if (accuracy >= 85) earnedStars = 3;
    setStars(earnedStars);

    // Animate XP
    let current = 0;
    const step = Math.max(1, Math.floor(xp / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= xp) {
        current = xp;
        clearInterval(interval);
      }
      setDisplayXP(current);
    }, 30);

    setAIRAMessage(
      `🎉 YOU DID IT, CADET! Mission Space Voyage is 100% Accomplished! You scored ${xp} XP with ${accuracy}% accuracy. I'm so proud of you! 🚀✨`,
      'celebrate'
    );

    return () => clearInterval(interval);
  }, [xp, accuracy]);

  const handleReplay = () => {
    audio.click();
    resetMission();
    setPhase('module-overview');
  };

  const handleReturnHome = () => {
    audio.click();
    resetMission();
    setPhase('mission-library');
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-4">
      <StarFieldCanvas theme="galaxy" />
      <Confetti />

      <div className="relative z-10 max-w-2xl w-full text-center py-8">
        {/* Animated Headline */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="mb-6"
        >
          <motion.div
            className="inline-block text-6xl mb-2"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🏆
          </motion.div>

          <motion.h1
            className="font-orbitron text-4xl md:text-5xl font-black text-white tracking-wider mb-2"
            style={{ textShadow: '0 0 40px rgba(0,212,255,0.8), 0 0 80px rgba(139,92,246,0.6)' }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            YOU DID IT, CADET!
          </motion.h1>

          <p className="font-orbitron text-lg text-cyan-400 font-bold uppercase tracking-widest">
            Mission: Space Voyage Complete 🚀
          </p>
        </motion.div>

        {/* Star Rating */}
        <motion.div
          className="flex justify-center items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {[1, 2, 3].map((starNum) => {
            const isEarned = starNum <= stars;
            return (
              <motion.div
                key={starNum}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.4 + starNum * 0.2, type: 'spring', stiffness: 300 }}
              >
                <FaStar
                  className={`text-5xl md:text-6xl ${
                    isEarned
                      ? 'text-yellow-400 drop-shadow-[0_0_25px_rgba(251,191,36,0.8)]'
                      : 'text-slate-700'
                  }`}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="glass-strong rounded-3xl p-6 md:p-8 mb-8 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ border: '1px solid rgba(0,212,255,0.3)' }}
        >
          <div className="flex flex-col items-center p-3 glass rounded-2xl">
            <FaTrophy className="text-yellow-400 text-2xl mb-2" />
            <span className="font-orbitron text-2xl font-black text-white">{displayXP}</span>
            <span className="text-xs text-slate-400 font-orbitron uppercase tracking-wider">Total XP</span>
          </div>

          <div className="flex flex-col items-center p-3 glass rounded-2xl">
            <FaBullseye className="text-purple-400 text-2xl mb-2" />
            <span className="font-orbitron text-2xl font-black text-white">{accuracy}%</span>
            <span className="text-xs text-slate-400 font-orbitron uppercase tracking-wider">Accuracy</span>
          </div>

          <div className="flex flex-col items-center p-3 glass rounded-2xl">
            <FaFire className="text-orange-400 text-2xl mb-2" />
            <span className="font-orbitron text-2xl font-black text-white">{streak}</span>
            <span className="text-xs text-slate-400 font-orbitron uppercase tracking-wider">Max Streak</span>
          </div>

          <div className="flex flex-col items-center p-3 glass rounded-2xl">
            <FaClock className="text-cyan-400 text-2xl mb-2" />
            <span className="font-orbitron text-2xl font-black text-white">{timeFormatted}</span>
            <span className="text-xs text-slate-400 font-orbitron uppercase tracking-wider">Mission Time</span>
          </div>
        </motion.div>

        {/* Earned Badges */}
        <AnimatePresence>
          {badges.length > 0 && (
            <motion.div
              className="glass rounded-3xl p-5 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <FaAward className="text-yellow-400" />
                <span className="font-orbitron text-xs text-yellow-400 uppercase tracking-widest">
                  Badges Earned This Mission
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {badges.map((b, i) => (
                  <motion.div
                    key={i}
                    className="glass-strong rounded-xl px-4 py-2 flex items-center gap-2 border border-yellow-500/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-lg">🏅</span>
                    <span className="font-orbitron text-sm font-bold text-white">{b}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            className="btn-primary px-8 py-4 flex items-center justify-center gap-3 text-lg font-orbitron font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReplay}
            onMouseEnter={() => audio.hover()}
          >
            <FaRedo /> Replay Mission
          </motion.button>

          <motion.button
            className="glass-strong px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-orbitron font-bold text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-400 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReturnHome}
            onMouseEnter={() => audio.hover()}
          >
            <FaRocket /> Mission Control
          </motion.button>
        </motion.div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionAccomplished;
