import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import R3FQuizEnvironmentCanvas from '../../shared/graphics/environment/R3FQuizEnvironmentCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import MissionProgress from '../components/MissionProgress';
import VisualizationModal from '../components/VisualizationModal';
import Confetti from '../components/Confetti';
import { audio } from '../../utils/audio';

const TruthOrBluff: React.FC = () => {
  const {
    currentTruthBluffIndex, setTruthBluffIndex, nextTruthBluff, prevTruthBluff,
    answeredTruthBluff, recordTruthBluff, setPhase, setVisualization, showVisualization, visualizationKey,
    showConfetti, triggerConfetti, addXP, addCoins, incrementStreak, resetStreak,
    setAIRAMessage, unlockBadge, completeMission, getCurrentMission,
  } = useGameStore();

  const currentMission = getCurrentMission();
  const truthBluffQuestions = currentMission.truthOrBluff;
  const question = truthBluffQuestions[currentTruthBluffIndex] || truthBluffQuestions[0];
  const answered = answeredTruthBluff[currentTruthBluffIndex];

  const [_selected, setSelected] = useState<'truth' | 'bluff' | null>(answered?.selected ?? null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(answered !== undefined ? answered.correct : null);
  const [showResult, setShowResult] = useState(answered !== undefined);
  const [shakeTruth, setShakeTruth] = useState(false);
  const [shakeBluff, setShakeBluff] = useState(false);
  const [isLocked, setIsLocked] = useState(answered !== undefined);

  // Floating particles state
  const [particles] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      size: 2 + Math.random() * 4,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
    }))
  );

  useEffect(() => {
    if (answered) {
      setSelected(answered.selected);
      setIsCorrect(answered.correct);
      setShowResult(true);
      setIsLocked(true);
    } else {
      setSelected(null);
      setIsCorrect(null);
      setShowResult(false);
      setIsLocked(false);
    }
    setAIRAMessage(
      `Truth or Bluff ${currentTruthBluffIndex + 1} of ${truthBluffQuestions.length}! Read this cosmic statement carefully, Cadet — some are VERY sneaky! 🌌`,
      'idle'
    );
  }, [currentTruthBluffIndex]);

  const handleAnswer = useCallback((choice: 'truth' | 'bluff') => {
    if (isLocked) return;
    setIsLocked(true);
    setSelected(choice);

    const correct = (choice === 'truth') === question.isTrue;
    setIsCorrect(correct);
    setShowResult(true);

    recordTruthBluff(currentTruthBluffIndex, choice, correct);

    if (correct) {
      audio.correct();
      addXP(40); addCoins(8);
      incrementStreak();
      triggerConfetti();
      setAIRAMessage(`🎉 Brilliant, Cadet! ${question.funFact}`, 'celebrate');
      if (currentTruthBluffIndex === truthBluffQuestions.length - 1) {
        unlockBadge('Truth Seeker');
        audio.badgeUnlock();
      }
    } else {
      resetStreak();
      audio.incorrect();
      // Shake the wrong button
      if (choice === 'truth') { setShakeTruth(true); setTimeout(() => setShakeTruth(false), 600); }
      else { setShakeBluff(true); setTimeout(() => setShakeBluff(false), 600); }
      setAIRAMessage(`This was actually ${question.isTrue ? 'TRUTH' : 'BLUFF'}! Don't worry, Cadet — ${question.explanation}`, 'explain');
    }
  }, [isLocked, question, currentTruthBluffIndex, recordTruthBluff, addXP, addCoins, incrementStreak, triggerConfetti, unlockBadge, resetStreak, setAIRAMessage]);

  const handleVisualize = () => {
    audio.click();
    setVisualization(question.visualization);
  };

  const handleVizClose = () => {
    setVisualization(null);
  };

  const goNext = () => {
    audio.navigation();
    if (currentTruthBluffIndex < truthBluffQuestions.length - 1) {
      nextTruthBluff();
    } else {
      console.log('🚀 Mission Completed Triggered in TruthOrBluff.tsx');
      completeMission();
      setPhase('mission-accomplished');
    }
  };

  const goPrev = () => {
    audio.navigation();
    if (currentTruthBluffIndex > 0) prevTruthBluff();
    else setPhase('quiz');
  };

  if (!question) return null;

  const canGoNext = answered !== undefined;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <R3FQuizEnvironmentCanvas topic={question.topic} questionTitle={question.statement} visualization={question.visualization} />
      {showConfetti && <Confetti />}

      <MissionProgress current={currentTruthBluffIndex + 1} total={truthBluffQuestions.length} phase="truth-bluff" />

      <div className="relative z-10 px-4 pt-20 pb-28 max-w-3xl mx-auto">

        {/* Header + dots */}
        <motion.div
          className="flex items-center justify-between mb-6"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          key={`tb-header-${currentTruthBluffIndex}`}
        >
          <div className="glass rounded-full px-4 py-1.5 flex items-center gap-2">
            <span className="text-sm">⚡</span>
            <span className="font-orbitron text-xs text-purple-400 uppercase tracking-wider">
              Truth or Bluff {currentTruthBluffIndex + 1} / {truthBluffQuestions.length}
            </span>
          </div>
          <div className="flex justify-center gap-1.5 mb-6">
          {truthBluffQuestions.map((_: unknown, i: number) => (
            <motion.button
              key={i}
              className="rounded-full transition-all"
              style={{
                width: i === currentTruthBluffIndex ? 24 : 8,
                height: 8,
                background: answeredTruthBluff[i]
                  ? (answeredTruthBluff[i].correct ? '#22c55e' : '#ef4444')
                  : i === currentTruthBluffIndex ? '#00d4ff' : 'rgba(255,255,255,0.15)',
              }}
              onClick={() => { audio.navigation(); setTruthBluffIndex(i); }}
              whileHover={{ scale: 1.3 }}
            />
          ))}
        </div>
        </motion.div>

        {/* Floating Statement Card */}
        <motion.div
          className="relative glass-strong rounded-3xl p-8 mb-8 overflow-hidden"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          key={`stmt-${currentTruthBluffIndex}`}
          style={{ border: '1px solid rgba(139,92,246,0.3)' }}
        >
          {/* Floating background particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: 'rgba(139,92,246,0.4)',
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.4, 1],
              }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            />
          ))}

          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-4">
              <motion.div
                className="text-4xl"
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >🌌</motion.div>
              <span className="font-orbitron text-xs text-purple-400 uppercase tracking-widest pt-1">
                {question.topic}
              </span>
            </div>
            <p className="font-orbitron text-xl md:text-2xl font-bold text-white leading-relaxed mb-3">
              "{question.statement}"
            </p>
            <p className="text-slate-500 font-inter text-sm">
              Is this a cosmic Truth or a sneaky Bluff, Cadet?
            </p>
          </div>
        </motion.div>

        {/* Truth / Bluff Buttons (before answer) */}
        {!showResult ? (
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* TRUTH */}
            <motion.button
              className="relative overflow-hidden rounded-3xl p-8 flex flex-col items-center gap-3 font-orbitron font-bold text-xl text-white cursor-pointer select-none"
              style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,163,74,0.08))', border: '1.5px solid rgba(34,197,94,0.35)' }}
              animate={shakeTruth ? { x: [0, -12, 12, -8, 8, 0] } : { scale: 1 }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(34,197,94,0.3)' }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleAnswer('truth')}
              onMouseEnter={() => audio.hover()}
            >
              {/* Hover shimmer */}
              <motion.div
                className="absolute inset-0 opacity-0"
                style={{ background: 'linear-gradient(120deg, transparent 30%, rgba(34,197,94,0.12) 50%, transparent 70%)' }}
                whileHover={{ opacity: 1 }}
              />
              <motion.span
                className="text-5xl relative z-10"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >✅</motion.span>
              <span className="relative z-10 tracking-wider" style={{ color: '#22c55e' }}>TRUTH</span>
              <span className="relative z-10 text-xs text-slate-400 font-inter font-normal">This is a real fact</span>
            </motion.button>

            {/* BLUFF */}
            <motion.button
              className="relative overflow-hidden rounded-3xl p-8 flex flex-col items-center gap-3 font-orbitron font-bold text-xl text-white cursor-pointer select-none"
              style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.08))', border: '1.5px solid rgba(239,68,68,0.35)' }}
              animate={shakeBluff ? { x: [0, -12, 12, -8, 8, 0] } : { scale: 1 }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(239,68,68,0.3)' }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleAnswer('bluff')}
              onMouseEnter={() => audio.hover()}
            >
              <motion.div
                className="absolute inset-0 opacity-0"
                style={{ background: 'linear-gradient(120deg, transparent 30%, rgba(239,68,68,0.12) 50%, transparent 70%)' }}
                whileHover={{ opacity: 1 }}
              />
              <motion.span
                className="text-5xl relative z-10"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >🚫</motion.span>
              <span className="relative z-10 tracking-wider" style={{ color: '#ef4444' }}>BLUFF</span>
              <span className="relative z-10 text-xs text-slate-400 font-inter font-normal">This is false</span>
            </motion.button>
          </motion.div>
        ) : (
          /* Result Reveal */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {/* Result badge */}
              <motion.div
                className="text-center mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <motion.div
                  className="text-7xl mb-2 inline-block"
                  animate={{ rotate: isCorrect ? [0, 15, -15, 0] : [0, 5, -5, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                >
                  {isCorrect ? '🎉' : '💡'}
                </motion.div>
                <div
                  className="font-orbitron text-3xl font-black mb-1"
                  style={{ color: isCorrect ? '#22c55e' : '#f59e0b', textShadow: `0 0 30px ${isCorrect ? '#22c55e' : '#f59e0b'}` }}
                >
                  {isCorrect ? 'Brilliant!' : 'Nice Try!'}
                </div>
                <div className="font-orbitron text-lg text-white">
                  This was{' '}
                  <span className={question.isTrue ? 'text-green-400' : 'text-red-400'} style={{ textShadow: question.isTrue ? '0 0 15px #22c55e' : '0 0 15px #ef4444' }}>
                    {question.isTrue ? 'TRUTH' : 'BLUFF'}
                  </span>
                </div>
              </motion.div>

              {/* Explanation */}
              <div className="rounded-2xl p-5 mb-4" style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
                <span className="font-orbitron text-xs text-purple-400 uppercase tracking-wider mb-2 block">Explanation</span>
                <p className="text-slate-300 font-inter leading-relaxed">{question.explanation}</p>
              </div>

              {/* Fun Fact */}
              <div className="rounded-2xl p-4 mb-5" style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)' }}>
                <div className="flex items-start gap-3">
                  <span className="text-xl">⭐</span>
                  <div>
                    <span className="font-orbitron text-xs text-yellow-400 uppercase tracking-wider">Fun Fact for Cadets</span>
                    <p className="text-slate-300 font-inter text-sm mt-1">{question.funFact}</p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 justify-center flex-wrap">
                <motion.button
                  className="glass px-6 py-3 rounded-xl text-cyan-400 font-orbitron text-sm hover:border-cyan-400 transition-all"
                  whileHover={{ scale: 1.05 }}
                  onClick={handleVisualize}
                  onMouseEnter={() => audio.hover()}
                >
                  🔬 Visualize It
                </motion.button>
                <motion.button
                  className="btn-primary px-8 py-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goNext}
                  onMouseEnter={() => audio.hover()}
                >
                  {currentTruthBluffIndex < truthBluffQuestions.length - 1
                    ? 'Next Challenge →'
                    : '🏅 Complete Mission'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Navigation bar */}
      <div className="fixed bottom-4 left-0 right-0 z-40 px-4">
        <div className="max-w-3xl mx-auto glass rounded-2xl px-5 py-3 flex items-center justify-between">
          <motion.button
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-orbitron text-sm"
            onClick={goPrev}
            whileHover={{ x: -3 }}
            onMouseEnter={() => audio.hover()}
          >
            <FaChevronLeft className="text-xs" />
            Previous
          </motion.button>
          <div className="font-orbitron text-xs text-slate-500">
            Round {currentTruthBluffIndex + 1} / {truthBluffQuestions.length}
          </div>
          <motion.button
            className={`flex items-center gap-2 font-orbitron text-sm transition-colors
              ${canGoNext ? 'text-purple-400 hover:text-white' : 'text-slate-600 cursor-not-allowed'}`}
            onClick={canGoNext ? goNext : undefined}
            disabled={!canGoNext}
            whileHover={canGoNext ? { x: 3 } : {}}
            onMouseEnter={() => { if (canGoNext) audio.hover(); }}
          >
            Skip →
            <FaChevronRight className="text-xs" />
          </motion.button>
        </div>
      </div>

      {/* Visualization Modal */}
      {showVisualization && visualizationKey && (
        <VisualizationModal
          vizKey={visualizationKey as any}
          onClose={handleVizClose}
          airaText={question.funFact}
        />
      )}

      <AIRAAssistant />
    </div>
  );
};

export default TruthOrBluff;
