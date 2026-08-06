import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaStar, FaRedo, FaRocket, FaClock, FaBullseye, FaCheck, FaTimes, FaAward, FaUserAstronaut } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import { groupPathwayManager } from '../../engine/GroupPathwayManager';
import R3FQuizEnvironmentCanvas from '../../shared/graphics/environment/R3FQuizEnvironmentCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import Confetti from '../components/Confetti';
import { audio } from '../../utils/audio';

const MissionAccomplished: React.FC = () => {
  const {
    xp, accuracy, correctAnswers, wrongAnswers, startTime, badges, resetMission, setPhase, setAIRAMessage, completeMission
  } = useGameStore();

  const [displayXP, setDisplayXP] = useState(0);
  const [stars, setStars] = useState(0);

  const durationSec = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
  const mins = Math.max(1, Math.floor(durationSec / 60));
  const secs = durationSec % 60;
  const timeFormatted = `${mins} min ${secs}s`;

  // Calculate Rank
  let rank = 'Cadet Explorer';
  if (accuracy >= 85) rank = 'Cosmic Commander';
  else if (accuracy >= 70) rank = 'Space Explorer';

  useEffect(() => {
    console.log('📌 [DEBUG LOG] Mission Completion Screen Reached -> Executing completeMission()');
    completeMission();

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
    const targetXP = Math.max(xp, 520);
    const step = Math.max(1, Math.floor(targetXP / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= targetXP) {
        current = targetXP;
        clearInterval(interval);
      }
      setDisplayXP(current);
    }, 30);

    const activeGroupDef = groupPathwayManager.getActiveGroupDefinition();
    const nextMissionTitle = groupPathwayManager.getNextUnlockedMissionTitle();

    let airaText = `Excellent work, Cadet! ${nextMissionTitle} has now been unlocked for ${activeGroupDef.name}. Return to the Mission Library to continue your journey. 🚀`;
    if (activeGroupDef.id === 'group-b') {
      airaText = `Fantastic! You've completed Stellar Voyage for ${activeGroupDef.name}. ${nextMissionTitle} is now available. 🛰️`;
    } else if (activeGroupDef.id === 'group-c') {
      airaText = `Mission complete! ${nextMissionTitle} is now unlocked for ${activeGroupDef.name}. Your next adventure awaits. ⚙️`;
    }

    setAIRAMessage(airaText, 'celebrate');

    return () => clearInterval(interval);
  }, [xp, accuracy, rank]);

  const handleReplay = () => {
    audio.click();
    resetMission();
    setPhase('module-overview');
  };

  const handleReturnHome = () => {
    audio.click();
    setPhase('module-overview');
  };

  const handleContinueToNextMission = () => {
    audio.click();
    setPhase('mission-library');
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-4">
      <R3FQuizEnvironmentCanvas topic="Mission Accomplished" questionTitle="Cosmic Commander" />
      <Confetti />

      <div className="relative z-10 max-w-3xl w-full text-center py-8">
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
            MISSION COMPLETE!
          </motion.h1>

          <p className="font-orbitron text-lg text-cyan-400 font-bold uppercase tracking-widest">
            Stellar Voyage • Learning Report
          </p>
        </motion.div>

        {/* Star Rating */}
        <motion.div
          className="flex justify-center items-center gap-4 mb-6"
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

        {/* Detailed LMS Performance Report Card */}
        <motion.div
          className="glass-strong rounded-3xl p-6 md:p-8 mb-8 border border-cyan-500/40 shadow-[0_0_50px_rgba(0,212,255,0.25)] text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-700/50 flex-wrap gap-2">
            <div>
              <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block">
                Official LMS Performance Report
              </span>
              <h2 className="font-orbitron text-2xl font-bold text-white">Stellar Voyage</h2>
            </div>

            <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 border border-purple-500/40">
              <FaUserAstronaut className="text-purple-400" />
              <span className="font-orbitron text-xs text-slate-300 font-bold uppercase">
                Rank: <span className="text-purple-400">{rank}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaBullseye className="text-cyan-400 text-xl mb-1.5" />
              <span className="font-orbitron text-xl font-bold text-white">{accuracy}%</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">Accuracy</span>
            </div>

            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaCheck className="text-emerald-400 text-xl mb-1.5" />
              <span className="font-orbitron text-xl font-bold text-emerald-400">{correctAnswers}</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">Correct</span>
            </div>

            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaTimes className="text-rose-400 text-xl mb-1.5" />
              <span className="font-orbitron text-xl font-bold text-rose-400">{wrongAnswers}</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">Incorrect</span>
            </div>

            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaTrophy className="text-yellow-400 text-xl mb-1.5" />
              <span className="font-orbitron text-xl font-bold text-yellow-400">+{displayXP}</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">XP Earned</span>
            </div>

            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaClock className="text-purple-400 text-xl mb-1.5" />
              <span className="font-orbitron text-sm font-bold text-white mt-1">{timeFormatted}</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">Time Taken</span>
            </div>

            <div className="flex flex-col items-center p-3 glass rounded-2xl text-center">
              <FaStar className="text-emerald-400 text-xl mb-1.5" />
              <span className="font-orbitron text-xl font-bold text-emerald-400">100%</span>
              <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider mt-0.5">Completion</span>
            </div>
          </div>
        </motion.div>

        {/* Earned Badges */}
        <AnimatePresence>
          {badges.length > 0 && (
            <motion.div
              className="glass rounded-3xl p-5 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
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
          transition={{ delay: 0.9 }}
        >
          <motion.button
            className="btn-primary px-8 py-4 flex items-center justify-center gap-3 text-lg font-orbitron font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleContinueToNextMission}
            onMouseEnter={() => audio.hover()}
          >
            <FaRocket /> Continue to Mission Library →
          </motion.button>

          <motion.button
            className="glass-strong px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-orbitron font-bold text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-400 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReturnHome}
            onMouseEnter={() => audio.hover()}
          >
            Mission Control
          </motion.button>

          <motion.button
            className="glass-strong px-6 py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-orbitron font-bold text-slate-400 hover:text-white border border-slate-800 hover:border-slate-600 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReplay}
            onMouseEnter={() => audio.hover()}
          >
            <FaRedo /> Replay
          </motion.button>
        </motion.div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionAccomplished;
