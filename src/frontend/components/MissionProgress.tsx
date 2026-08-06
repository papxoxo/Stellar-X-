import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBolt, FaListAlt } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import { audio } from '../../utils/audio';

interface Props {
  current: number;
  total: number;
  phase?: 'quiz' | 'truth-bluff';
}

// Milestone Overlay
const MilestoneToast: React.FC<{ xp: number; onDone: () => void }> = ({ xp, onDone }) => {
  useEffect(() => {
    audio.milestone();
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      className="fixed top-24 left-1/2 z-[200] pointer-events-none"
      style={{ x: '-50%' }}
      initial={{ y: -60, opacity: 0, scale: 0.7 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -60, opacity: 0, scale: 0.7 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <div className="glass-strong rounded-2xl px-8 py-4 flex items-center gap-4"
        style={{ border: '1px solid rgba(251,191,36,0.5)', boxShadow: '0 0 40px rgba(251,191,36,0.4)' }}>
        <motion.span
          className="text-4xl"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 0.6, repeat: 2 }}
        >⚡</motion.span>
        <div>
          <div className="font-orbitron text-xs text-yellow-400 uppercase tracking-widest">Milestone!</div>
          <div className="font-orbitron text-xl font-bold text-white">{xp} XP Reached! 🚀</div>
        </div>
      </div>
    </motion.div>
  );
};

// Mission Log Drawer
const MissionLog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { answeredQuestions, answeredTruthBluff, getCurrentMission } = useGameStore();
  const currentMission = getCurrentMission();
  const quizQuestions = currentMission.quizzes;
  const truthBluffQuestions = currentMission.truthOrBluff;

  return (
    <motion.div
      className="fixed top-20 right-6 z-[180] w-80 glass-strong rounded-2xl p-4 max-h-[70vh] overflow-y-auto border border-cyan-500/30"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 80 }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">Mission Log</span>
        <button className="text-slate-500 hover:text-white text-xs" onClick={onClose}>✕</button>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-slate-500 font-orbitron uppercase mb-1">Quiz Questions</div>
        {quizQuestions.map((q, i) => {
          const ans = answeredQuestions[i];
          return (
            <div key={i} className="flex items-start gap-2 text-xs">
              <span className={`mt-0.5 ${ans ? (ans.correct ? 'text-green-400' : 'text-red-400') : 'text-slate-600'}`}>
                {ans ? (ans.correct ? '✓' : '✗') : '○'}
              </span>
              <span className={`leading-snug ${ans ? 'text-slate-300' : 'text-slate-600'}`}>
                {q.question.slice(0, 55)}...
              </span>
            </div>
          );
        })}
        <div className="text-xs text-slate-500 font-orbitron uppercase mb-1 mt-3">Truth or Bluff</div>
        {truthBluffQuestions.map((q, i) => {
          const ans = answeredTruthBluff[i];
          return (
            <div key={i} className="flex items-start gap-2 text-xs">
              <span className={`mt-0.5 ${ans ? (ans.correct ? 'text-green-400' : 'text-red-400') : 'text-slate-600'}`}>
                {ans ? (ans.correct ? '✓' : '✗') : '○'}
              </span>
              <span className={`leading-snug ${ans ? 'text-slate-300' : 'text-slate-600'}`}>
                {q.statement.slice(0, 55)}...
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const MissionProgress: React.FC<Props> = ({ current, total, phase = 'quiz' }) => {
  const {
    xp, streak, accuracy, startTime, showXpPopup, xpGained,
    showMilestone, milestoneXP, missionLogOpen, toggleMissionLog, setPhase,
  } = useGameStore();

  const [elapsedSec, setElapsedSec] = useState(0);
  const [prevXP, setPrevXP] = useState(0);
  const [displayXP, setDisplayXP] = useState(0);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Live timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (startTime) {
        setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  // Animate XP counter
  useEffect(() => {
    if (animRef.current) clearInterval(animRef.current);
    const start = prevXP;
    const end = xp;
    if (start === end) return;
    const steps = 20;
    const diff = (end - start) / steps;
    let step = 0;
    animRef.current = setInterval(() => {
      step++;
      setDisplayXP(Math.round(start + diff * step));
      if (step >= steps) {
        if (animRef.current) clearInterval(animRef.current);
        setDisplayXP(end);
        setPrevXP(end);
        if (end > start) audio.xpReward();
      }
    }, 30);
    return () => { if (animRef.current) clearInterval(animRef.current); };
  }, [xp]);

  const progress = (current / total) * 100;
  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;
  const timeStr = `${mins}:${String(secs).padStart(2, '0')}`;

  return (
    <>
      {/* Milestone Toast */}
      <AnimatePresence>
        {showMilestone && (
          <MilestoneToast
            xp={milestoneXP}
            onDone={() => useGameStore.setState({ showMilestone: false })}
          />
        )}
      </AnimatePresence>

      {/* Mission Log */}
      <AnimatePresence>
        {missionLogOpen && <MissionLog onClose={toggleMissionLog} />}
      </AnimatePresence>

      {/* HUD Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 px-3 pt-2.5 pb-2"
        initial={{ y: -70 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        <div className="glass rounded-2xl px-4 py-2.5 mx-auto max-w-5xl">
          <div className="flex items-center justify-between gap-3">

            {/* Left: Back to Mission Control + Phase + counter */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={() => {
                  audio.click();
                  setPhase('module-overview');
                }}
                className="flex items-center gap-1.5 glass px-2.5 py-1 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-semibold whitespace-nowrap"
                title="Back to Mission Control (Auto-saves progress)"
              >
                <span>⬅</span>
                <span className="hidden sm:inline">Mission Control</span>
              </button>
              <div className="hidden md:flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-orbitron text-[10px] text-cyan-400 uppercase tracking-widest whitespace-nowrap">
                  {phase === 'quiz' ? 'Quiz' : 'Truth·Bluff'}
                </span>
              </div>
              <div className="font-orbitron text-sm font-bold text-white whitespace-nowrap">
                {current}/{total}
              </div>
            </div>

            {/* Center: Progress bar */}
            <div className="flex-1 min-w-0">
              <div className="progress-bar h-2">
                <motion.div
                  className="progress-fill h-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                />
              </div>
            </div>

            {/* Right: Stats */}
            <div className="flex items-center gap-2.5">
              {/* XP with glow animation */}
              <div className="relative flex items-center gap-1">
                <motion.div
                  animate={showXpPopup ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <FaBolt className="text-yellow-400 text-xs" />
                </motion.div>
                <motion.span
                  className="font-orbitron text-sm font-bold text-yellow-400 tabular-nums min-w-[42px]"
                  animate={showXpPopup ? { textShadow: ['0 0 0px #fbbf24', '0 0 20px #fbbf24', '0 0 0px #fbbf24'] } : {}}
                  transition={{ duration: 0.6 }}
                >
                  {displayXP}
                </motion.span>

                {/* Floating +XP */}
                <AnimatePresence>
                  {showXpPopup && (
                    <motion.div
                      className="absolute -top-7 left-0 font-orbitron text-xs font-bold text-green-400 whitespace-nowrap pointer-events-none"
                      initial={{ y: 0, opacity: 1 }}
                      animate={{ y: -30, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2 }}
                    >
                      +{xpGained} XP
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Streak */}
              {streak > 0 && (
                <motion.div
                  className="hidden sm:flex items-center gap-1"
                  animate={streak >= 3 ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.6, repeat: streak >= 3 ? Infinity : 0 }}
                >
                  <span className="text-sm">🔥</span>
                  <span className="font-orbitron text-xs font-bold text-orange-400">{streak}</span>
                </motion.div>
              )}

              {/* Accuracy */}
              <div className="hidden md:flex items-center gap-1">
                <span className="text-xs">🎯</span>
                <span className="font-orbitron text-xs font-bold text-purple-400">{accuracy}%</span>
              </div>

              {/* Timer */}
              <div className="hidden lg:flex items-center gap-1">
                <span className="text-xs">⏱</span>
                <span className="font-orbitron text-xs font-bold text-slate-400 tabular-nums">{timeStr}</span>
              </div>

              {/* Mission Log toggle */}
              <button
                className="flex items-center gap-1 glass px-2 py-1 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors text-xs"
                onClick={() => { toggleMissionLog(); audio.click(); }}
                title="Mission Log"
              >
                <FaListAlt className="text-xs" />
                <span className="hidden md:inline font-orbitron text-[10px]">Log</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default MissionProgress;
