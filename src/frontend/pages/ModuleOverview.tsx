import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRocket, FaArrowRight, FaCheck, FaLock, FaRedo, FaChartLine, FaBrain, FaBullseye, FaBolt, FaClock } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

const ModuleOverview: React.FC = () => {
  const {
    setPhase,
    setAIRAMessage,
    getProgressPercent,
    getLastActivityName,
    getResumeButtonLabel,
    getFormattedLastSaved,
    accuracy,
    xp,
    totalAnswered,
    resumeMission,
    startMission,
    resetMission,
    lastActivePhase,
    answeredQuestions,
    answeredTruthBluff,
    getCurrentMission,
  } = useGameStore();

  const currentMission = getCurrentMission();
  const missionData = currentMission.config;

  const [showRestartModal, setShowRestartModal] = useState(false);

  const progressPercent = getProgressPercent();
  const checkpointName = getLastActivityName();
  const buttonLabel = getResumeButtonLabel();
  const formattedLastSaved = getFormattedLastSaved();
  const hasStarted = progressPercent > 0;
  const isCompleted = progressPercent === 100;

  const quizAnsweredCount = Object.keys(answeredQuestions).length;
  const tbAnsweredCount = Object.keys(answeredTruthBluff).length;

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage(
        isCompleted
          ? `Mission Accomplished, Cadet! 100% completed with ${accuracy}% accuracy! Ready to review your achievements? 🏆`
          : hasStarted
            ? `Welcome back to Mission Control, Cadet! 🚀 Your mission is ${progressPercent}% complete. Last checkpoint: ${checkpointName}. Ready to continue where you left off?`
            : `Welcome to ${missionData.title} Mission Control Hub! Inspect mission parameters and click Start Mission to begin! 🌌`,
        'greeting'
      );
    }, 600);
  }, [hasStarted, isCompleted, progressPercent, accuracy, checkpointName, missionData.title, setAIRAMessage]);

  const handlePrimaryAction = () => {
    if (currentMission.quizzes.length === 0) {
      setPhase('mission-placeholder');
      return;
    }

    if (hasStarted) {
      resumeMission();
    } else {
      startMission();
    }
  };

  const handleConfirmRestart = () => {
    resetMission();
    setShowRestartModal(false);
    startMission();
  };

  // Section status determination
  const isIntroComplete = hasStarted || totalAnswered > 0;
  const isIntroActive = lastActivePhase === 'introduction' && !isCompleted && totalAnswered === 0;

  const isQuizUnlocked = isIntroComplete;
  const isQuizComplete = quizAnsweredCount >= 7;
  const isQuizActive = lastActivePhase === 'quiz' && !isQuizComplete;

  const isTbUnlocked = isQuizComplete || tbAnsweredCount > 0;
  const isTbComplete = tbAnsweredCount >= 9;
  const isTbActive = lastActivePhase === 'truth-or-bluff' && !isTbComplete;

  const isFinishUnlocked = isCompleted;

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
            onClick={() => setPhase('mission-library')}
            className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-bold mb-6"
          >
            ⬅ Back to Missions
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #00d4ff, #8b5cf6)' }} />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">Mission Control Hub</span>
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">Stellar Voyage</h1>
          <p className="text-slate-400 font-inter">Mission overview, performance analytics, and interactive learning timeline.</p>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="relative z-10 px-6 pb-16">
        <div className="max-w-5xl mx-auto space-y-8">

          {/* DEDICATED LMS SINGLE CURRENT MISSION CARD */}
          <motion.div
            className="glass-strong rounded-3xl p-6 md:p-8 border border-cyan-500/50 shadow-[0_0_40px_rgba(0,212,255,0.25)] relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {/* Subtle background ambient glow */}
            <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 text-xl shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                  🚀
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block">
                      🚀 Mission Control Hub
                    </span>
                    <span
                      className={`text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full ${
                        isCompleted
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : hasStarted
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {isCompleted ? '✅ Completed' : hasStarted ? '▶ In Progress' : '🚀 Not Started'}
                    </span>
                  </div>
                  <h3 className="font-orbitron text-2xl font-bold text-white mt-0.5">Stellar Voyage</h3>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {hasStarted && (
                  <button
                    onClick={() => setShowRestartModal(true)}
                    className="glass px-4 py-3 rounded-2xl text-xs font-orbitron font-bold text-slate-400 hover:text-red-400 hover:border-red-500/40 flex items-center gap-2 transition-all"
                    title="Restart mission from beginning"
                  >
                    <FaRedo className="text-xs" /> Restart Mission
                  </button>
                )}

                <motion.button
                  onClick={handlePrimaryAction}
                  className="btn-primary flex items-center gap-2 px-7 py-3.5 text-sm font-orbitron font-bold shadow-[0_0_25px_rgba(0,212,255,0.4)]"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {buttonLabel} <FaArrowRight className="text-xs" />
                </motion.button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-orbitron mb-2">
                <span className="text-slate-300">Progress</span>
                <span className="text-cyan-400 font-bold text-sm">{progressPercent}%</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: isCompleted
                      ? 'linear-gradient(90deg, #10b981, #00d4ff)'
                      : 'linear-gradient(90deg, #00d4ff, #8b5cf6)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Exact LMS 6-Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-5 border-t border-slate-700/50">
              {/* Stat 1: Progress */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaChartLine className="text-cyan-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">Progress</span>
                <span className="font-orbitron font-bold text-white text-base mt-0.5">{progressPercent}%</span>
              </div>

              {/* Stat 2: Questions Solved */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBrain className="text-purple-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">Questions Solved</span>
                <span className="font-orbitron font-bold text-white text-base mt-0.5">{totalAnswered} / 16</span>
              </div>

              {/* Stat 3: Accuracy (Real formula or '—') */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBullseye className="text-green-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">Accuracy</span>
                {accuracy === -1 ? (
                  <div className="flex flex-col items-center">
                    <span className="font-orbitron font-bold text-slate-500 text-base mt-0.5">—</span>
                    <span className="text-[9px] text-slate-500 font-inter">Not enough data</span>
                  </div>
                ) : (
                  <span className="font-orbitron font-bold text-green-400 text-base mt-0.5">{accuracy}%</span>
                )}
              </div>

              {/* Stat 4: XP Earned */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBolt className="text-yellow-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">XP Earned</span>
                <span className="font-orbitron font-bold text-yellow-400 text-base mt-0.5">{xp} XP</span>
              </div>

              {/* Stat 5: Current Checkpoint */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaRocket className="text-cyan-300 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">Current Lesson</span>
                <span className="font-orbitron text-xs text-cyan-300 font-bold truncate max-w-[110px] mt-0.5">
                  {checkpointName}
                </span>
              </div>

              {/* Stat 6: Last Saved */}
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaClock className="text-slate-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider">Last Saved</span>
                <span className="font-orbitron text-xs text-slate-300 font-semibold mt-0.5">{formattedLastSaved}</span>
              </div>
            </div>
          </motion.div>

          {/* MISSION TIMELINE */}
          <motion.div
            className="glass-strong rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800">
              <div>
                <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block">
                  Learning Flow Map
                </span>
                <h3 className="font-orbitron text-2xl font-bold text-white">Mission Progress Timeline</h3>
              </div>
              <span className="text-xs text-slate-400 font-inter">Click any unlocked checkpoint to resume</span>
            </div>

            <div className="space-y-4">
              {/* Timeline Item 1: Introduction */}
              <motion.div
                onClick={() => setPhase('introduction')}
                className={`p-4 md:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isIntroActive
                    ? 'glass-strong border-cyan-400/80 shadow-[0_0_25px_rgba(0,212,255,0.25)] animate-pulse'
                    : isIntroComplete
                      ? 'glass border-emerald-500/40 bg-emerald-950/10 hover:border-emerald-400'
                      : 'glass border-slate-800 opacity-60 hover:opacity-100'
                }`}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 text-lg">
                    🚀
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-[11px] text-slate-400 uppercase tracking-wider">Section 1</span>
                    </div>
                    <h4 className="font-orbitron font-bold text-white text-base">Introduction & Mission Briefing</h4>
                    <p className="text-slate-400 text-xs font-inter mt-0.5">Welcome aboard, objectives, and meeting AIRA guide</p>
                  </div>
                </div>

                <div>
                  {isIntroComplete ? (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-emerald-400 border border-emerald-500/40 flex items-center gap-1.5 font-bold">
                      <FaCheck className="text-xs" /> Completed
                    </span>
                  ) : isIntroActive ? (
                    <span className="glass-strong px-3 py-1.5 rounded-full text-xs font-orbitron text-cyan-300 border border-cyan-400 flex items-center gap-1.5 font-bold">
                      ▶ In Progress
                    </span>
                  ) : (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-slate-400 border border-slate-700 flex items-center gap-1.5 font-semibold">
                      🚀 Start
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Timeline Item 2: Quiz Challenge */}
              <motion.div
                onClick={() => {
                  if (isQuizUnlocked) {
                    setPhase('quiz');
                  }
                }}
                className={`p-4 md:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isQuizActive
                    ? 'glass-strong border-cyan-400/80 shadow-[0_0_25px_rgba(0,212,255,0.25)] animate-pulse cursor-pointer'
                    : isQuizComplete
                      ? 'glass border-emerald-500/40 bg-emerald-950/10 hover:border-emerald-400 cursor-pointer'
                      : isQuizUnlocked
                        ? 'glass border-slate-700 hover:border-cyan-400 cursor-pointer'
                        : 'glass border-slate-800/60 opacity-40 cursor-not-allowed'
                }`}
                whileHover={isQuizUnlocked ? { scale: 1.01 } : {}}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-400 text-lg">
                    🧠
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-[11px] text-slate-400 uppercase tracking-wider">Section 2</span>
                      <span className="text-[10px] text-purple-400 font-orbitron">({quizAnsweredCount} / 7 Solved)</span>
                    </div>
                    <h4 className="font-orbitron font-bold text-white text-base">Quiz Challenge & Interactive 3D Visualizations</h4>
                    <p className="text-slate-400 text-xs font-inter mt-0.5">7 Questions on light speed, space physics, ISS orbits & solar science</p>
                  </div>
                </div>

                <div>
                  {isQuizComplete ? (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-emerald-400 border border-emerald-500/40 flex items-center gap-1.5 font-bold">
                      <FaCheck className="text-xs" /> Completed
                    </span>
                  ) : isQuizActive ? (
                    <span className="glass-strong px-3 py-1.5 rounded-full text-xs font-orbitron text-cyan-300 border border-cyan-400 flex items-center gap-1.5 font-bold">
                      ▶ In Progress
                    </span>
                  ) : isQuizUnlocked ? (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-cyan-400 border border-cyan-500/40 flex items-center gap-1.5 font-semibold">
                      ▶ Available
                    </span>
                  ) : (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-slate-500 border border-slate-800 flex items-center gap-1.5">
                      <FaLock className="text-[10px]" /> Locked
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Timeline Item 3: Truth or Bluff */}
              <motion.div
                onClick={() => {
                  if (isTbUnlocked) {
                    setPhase('truth-or-bluff');
                  }
                }}
                className={`p-4 md:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isTbActive
                    ? 'glass-strong border-cyan-400/80 shadow-[0_0_25px_rgba(0,212,255,0.25)] animate-pulse cursor-pointer'
                    : isTbComplete
                      ? 'glass border-emerald-500/40 bg-emerald-950/10 hover:border-emerald-400 cursor-pointer'
                      : isTbUnlocked
                        ? 'glass border-slate-700 hover:border-cyan-400 cursor-pointer'
                        : 'glass border-slate-800/60 opacity-40 cursor-not-allowed'
                }`}
                whileHover={isTbUnlocked ? { scale: 1.01 } : {}}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-yellow-500/20 border border-yellow-400/40 flex items-center justify-center text-yellow-400 text-lg">
                    🎯
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-[11px] text-slate-400 uppercase tracking-wider">Section 3</span>
                      <span className="text-[10px] text-yellow-400 font-orbitron">({tbAnsweredCount} / 9 Solved)</span>
                    </div>
                    <h4 className="font-orbitron font-bold text-white text-base">Truth or Bluff Cosmic Puzzles</h4>
                    <p className="text-slate-400 text-xs font-inter mt-0.5">9 Mind-bending space statements & simulations</p>
                  </div>
                </div>

                <div>
                  {isTbComplete ? (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-emerald-400 border border-emerald-500/40 flex items-center gap-1.5 font-bold">
                      <FaCheck className="text-xs" /> Completed
                    </span>
                  ) : isTbActive ? (
                    <span className="glass-strong px-3 py-1.5 rounded-full text-xs font-orbitron text-cyan-300 border border-cyan-400 flex items-center gap-1.5 font-bold">
                      ▶ In Progress
                    </span>
                  ) : isTbUnlocked ? (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-cyan-400 border border-cyan-500/40 flex items-center gap-1.5 font-semibold">
                      ▶ Available
                    </span>
                  ) : (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-slate-500 border border-slate-800 flex items-center gap-1.5">
                      <FaLock className="text-[10px]" /> Locked
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Timeline Item 4: Mission Complete */}
              <motion.div
                onClick={() => {
                  if (isFinishUnlocked) {
                    setPhase('mission-accomplished');
                  }
                }}
                className={`p-4 md:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isCompleted
                    ? 'glass-strong border-emerald-400 bg-emerald-950/20 hover:border-emerald-300 cursor-pointer'
                    : 'glass border-slate-800/60 opacity-40 cursor-not-allowed'
                }`}
                whileHover={isFinishUnlocked ? { scale: 1.01 } : {}}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 text-lg">
                    🏆
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-[11px] text-slate-400 uppercase tracking-wider">Section 4</span>
                    </div>
                    <h4 className="font-orbitron font-bold text-white text-base">Final LMS Assessment & Explorer Badge</h4>
                    <p className="text-slate-400 text-xs font-inter mt-0.5">Comprehensive performance report, accuracy breakdown & rank unlock</p>
                  </div>
                </div>

                <div>
                  {isCompleted ? (
                    <span className="glass-strong px-3 py-1.5 rounded-full text-xs font-orbitron text-emerald-400 border border-emerald-400 flex items-center gap-1.5 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                      <FaCheck className="text-xs" /> Unlocked
                    </span>
                  ) : (
                    <span className="glass px-3 py-1.5 rounded-full text-xs font-orbitron text-slate-500 border border-slate-800 flex items-center gap-1.5">
                      <FaLock className="text-[10px]" /> Locked
                    </span>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* RESTART MISSION CONFIRMATION MODAL */}
      <AnimatePresence>
        {showRestartModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-strong rounded-3xl p-6 md:p-8 max-w-md w-full border border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] text-center relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 text-2xl mx-auto mb-4">
                ⚠️
              </div>

              <h3 className="font-orbitron text-xl font-bold text-white mb-2">Restart Space Voyage?</h3>
              <p className="text-slate-300 text-xs font-inter leading-relaxed mb-6">
                Are you sure you want to restart the mission? This will reset all current quiz answers, accuracy stats, and XP earned for Space Voyage.
              </p>

              <div className="flex items-center gap-3 justify-center">
                <button
                  onClick={() => setShowRestartModal(false)}
                  className="glass px-5 py-2.5 rounded-xl font-orbitron text-xs font-bold text-slate-300 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRestart}
                  className="bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-orbitron text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg transition-all"
                >
                  Yes, Restart Mission
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AIRAAssistant />
    </div>
  );
};

export default ModuleOverview;
