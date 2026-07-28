import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaTimes, FaLightbulb, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import MissionProgress from '../components/MissionProgress';
import VisualizationModal from '../components/VisualizationModal';
import Confetti from '../components/Confetti';
import { quizQuestions } from '../data/curriculum';
import { audio } from '../utils/audio';

const LETTERS = ['A', 'B', 'C', 'D'];
const TOPIC_ICON: Record<string, string> = {
  'Sunlight & Speed of Light': '☀️',
  'Sound & Vacuum': '🔇',
  'ISS & Orbital Mechanics': '🛸',
  "Sun's True Color": '🌟',
  'Chandrayaan-3 & Moon Exploration': '🌙',
  'Uranus & Planetary Science': '🔵',
  'Speed of Light': '⚡',
};

const QuizChallenge: React.FC = () => {
  const {
    currentQuizIndex, setPhase, addXP, addCoins,
    recordAnswer, nextQuizQuestion, prevQuizQuestion, setQuizIndex,
    setVisualization, showVisualization, visualizationKey,
    setAIRAMessage, triggerConfetti, showConfetti,
    incrementStreak, resetStreak,
    answeredQuestions,
    unlockBadge,
  } = useGameStore();

  const question = quizQuestions[currentQuizIndex];
  const answered = answeredQuestions[currentQuizIndex];

  // local state per question
  const [selectedIndex, setSelectedIndex] = useState<number | null>(answered?.selectedIndex ?? null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(answered !== undefined ? answered.correct : null);
  const [attempts, setAttempts] = useState(answered?.attempts ?? 0);
  const [showHint, setShowHint] = useState(false);
  const [showExcellent, setShowExcellent] = useState(false);
  const [navLocked, setNavLocked] = useState(false);
  const [shakingIndex, setShakingIndex] = useState<number | null>(null);

  // Sync state when navigating back to a previously answered question
  useEffect(() => {
    if (answered) {
      setSelectedIndex(answered.selectedIndex);
      setIsCorrect(answered.correct);
      setAttempts(answered.attempts);
      setShowHint(false);
    } else {
      setSelectedIndex(null);
      setIsCorrect(null);
      setAttempts(0);
      setShowHint(false);
      setShowExcellent(false);
    }

    // AIRA coaching message
    const quips = [
      `Mission ${currentQuizIndex + 1} of ${quizQuestions.length} — ${question.topic}! Ready, Cadet? 🌌`,
      `Topic: ${question.topic}. Read carefully, Cadet! 🎯`,
      `This one tests your cosmic knowledge, Cadet! Think it through! ⭐`,
      `Almost there, Cadet! You're doing great — ${quizQuestions.length - currentQuizIndex} questions left!`,
    ];
    const idx = Math.min(currentQuizIndex, quips.length - 1);
    if (!answered) {
      setAIRAMessage(quips[idx], 'idle');
    }
  }, [currentQuizIndex]);

  const handleAnswer = useCallback((index: number) => {
    if (selectedIndex !== null || navLocked) return;
    setNavLocked(true);
    setSelectedIndex(index);

    const correct = index === question.correctIndex;
    setIsCorrect(correct);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (correct) {
      audio.correct();
      const xpReward = attempts === 0 ? question.xpReward : Math.floor(question.xpReward * 0.5);
      addXP(xpReward);
      addCoins(10);
      recordAnswer(currentQuizIndex, index, true, newAttempts);
      incrementStreak();
      triggerConfetti();
      setShowExcellent(true);
      setAIRAMessage(`🎉 Excellent, Cadet! ${question.funFact}`, 'celebrate');

      // Badge on perfect streak
      if (currentQuizIndex === quizQuestions.length - 1) {
        unlockBadge('Quiz Master');
        audio.badgeUnlock();
      }

      setTimeout(() => {
        setShowExcellent(false);
        setVisualization(question.visualization);
        setNavLocked(false);
      }, 2200);
    } else {
      audio.incorrect();
      setShakingIndex(index);
      setTimeout(() => setShakingIndex(null), 600);
      resetStreak();

      if (newAttempts >= 2) {
        // Show correct answer after 2nd attempt
        recordAnswer(currentQuizIndex, index, false, newAttempts);
        setAIRAMessage(`💡 Here's the secret, Cadet: ${question.funFact}`, 'explain');
        setTimeout(() => {
          setVisualization(question.visualization);
          setNavLocked(false);
        }, 2500);
      } else {
        // First wrong — hint, allow retry
        setShowHint(true);
        setAIRAMessage(`Don't give up, Cadet! Hint: ${question.hint}`, 'hint');
        audio.hint();
        setTimeout(() => {
          setSelectedIndex(null);
          setIsCorrect(null);
          setNavLocked(false);
        }, 1800);
      }
    }
  }, [selectedIndex, navLocked, question, attempts, currentQuizIndex]);

  const handleVizClose = () => {
    setVisualization(null);
    if (currentQuizIndex < quizQuestions.length - 1) {
      nextQuizQuestion();
    } else {
      setPhase('truth-or-bluff');
    }
  };

  const goNext = () => {
    audio.navigation();
    if (currentQuizIndex < quizQuestions.length - 1) {
      nextQuizQuestion();
    } else {
      setPhase('truth-or-bluff');
    }
  };

  const goPrev = () => {
    audio.navigation();
    if (currentQuizIndex > 0) prevQuizQuestion();
  };

  if (!question) return null;

  const topicIcon = TOPIC_ICON[question.topic] || '🌌';
  const isAnswered = answered !== undefined || (isCorrect !== null && attempts >= 2);
  const canGoNext = isAnswered || answered !== undefined;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarFieldCanvas theme={question.background} />
      {showConfetti && <Confetti />}

      {/* HUD */}
      <MissionProgress current={currentQuizIndex + 1} total={quizQuestions.length} phase="quiz" />

      {/* Excellent Banner */}
      <AnimatePresence>
        {showExcellent && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            <div className="text-center">
              <motion.div
                className="font-orbitron text-5xl font-black text-white mb-2"
                style={{ textShadow: '0 0 50px #22c55e, 0 0 100px #22c55e' }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 0.5, repeat: 2 }}
              >
                EXCELLENT!
              </motion.div>
              <div className="font-orbitron text-2xl text-green-400">CADET! ⭐</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 px-4 pt-20 pb-28 max-w-4xl mx-auto">
        {/* Topic badge + progress dots */}
        <motion.div
          className="flex items-center justify-between mb-5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          key={`q-header-${currentQuizIndex}`}
        >
          <div className="glass rounded-full px-4 py-1.5 flex items-center gap-2">
            <span className="text-sm">{topicIcon}</span>
            <span className="font-orbitron text-xs text-slate-300 max-w-[200px] truncate">{question.topic}</span>
          </div>
          <div className="flex gap-1.5">
            {quizQuestions.map((_, i) => (
              <motion.button
                key={i}
                className="rounded-full transition-all"
                style={{
                  width: i === currentQuizIndex ? 20 : 8,
                  height: 8,
                  background: answeredQuestions[i]
                    ? (answeredQuestions[i].correct ? '#22c55e' : '#ef4444')
                    : i === currentQuizIndex ? '#00d4ff' : 'rgba(255,255,255,0.15)',
                }}
                onClick={() => { audio.navigation(); setQuizIndex(i); }}
                whileHover={{ scale: 1.3 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Topic visual */}
        <motion.div
          className="text-center mb-5"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.05 }}
          key={`icon-${currentQuizIndex}`}
        >
          <motion.div
            className="text-7xl inline-block"
            animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.5))' }}
          >
            {topicIcon}
          </motion.div>
        </motion.div>

        {/* Question card */}
        <motion.div
          className="glass-strong rounded-3xl p-6 md:p-8 mb-5"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          key={`q-${currentQuizIndex}`}
        >
          <h2 className="font-orbitron text-xl md:text-2xl font-bold text-white leading-relaxed text-center">
            {question.question}
          </h2>
        </motion.div>

        {/* Hint bar */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              className="flex items-start gap-3 rounded-2xl p-4 mb-4"
              style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.25)' }}
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            >
              <FaLightbulb className="text-yellow-400 text-xl flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-orbitron text-xs text-yellow-400 uppercase tracking-wider">AIRA's Hint</span>
                <p className="text-slate-300 text-sm font-inter mt-1">{question.hint}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Answer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {question.options.map((option, i) => {
            const isSelected = selectedIndex === i;
            const isRight = isSelected && isCorrect === true;
            const isWrong = isSelected && isCorrect === false && attempts >= 2;
            const isRevealedCorrect = attempts >= 2 && i === question.correctIndex && !isCorrect;
            const prevCorrect = answered && i === answered.selectedIndex && answered.correct;
            const prevWrong = answered && i === answered.selectedIndex && !answered.correct && answered.attempts >= 2;
            const prevRevealed = answered && !answered.correct && i === question.correctIndex;

            const showGreen = isRight || isRevealedCorrect || prevCorrect || prevRevealed;
            const showRed = isWrong || prevWrong;

            return (
              <motion.button
                key={i}
                className={`answer-card text-left w-full relative overflow-hidden
                  ${showGreen ? 'correct' : showRed ? 'incorrect' : isSelected ? 'selected' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                animate={shakingIndex === i
                  ? { x: [0, -10, 10, -8, 8, 0], opacity: 1, y: 0 }
                  : { opacity: 1, y: 0 }
                }
                transition={{ delay: 0.2 + i * 0.07, type: 'spring', stiffness: 200 }}
                onClick={() => handleAnswer(i)}
                disabled={answered !== undefined || (selectedIndex !== null && !navLocked === false)}
                whileHover={!answered && selectedIndex === null ? { scale: 1.02, y: -2 } : {}}
                whileTap={!answered && selectedIndex === null ? { scale: 0.98 } : {}}
                onMouseEnter={() => { if (!answered && selectedIndex === null) audio.hover(); }}
              >
                {/* Hover shimmer */}
                <motion.div
                  className="absolute inset-0 opacity-0 pointer-events-none"
                  style={{ background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)' }}
                  whileHover={{ opacity: 1 }}
                />

                <div className="flex items-center gap-4 relative z-10">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-orbitron font-bold text-sm text-white transition-all"
                    style={{
                      background: showGreen
                        ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                        : showRed
                        ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                        : isSelected
                        ? 'linear-gradient(135deg, #00d4ff, #8b5cf6)'
                        : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {showGreen ? <FaCheck /> : showRed ? <FaTimes /> : LETTERS[i]}
                  </div>
                  <span className="font-inter text-base text-white leading-snug">{option}</span>
                  {showGreen && (
                    <motion.span
                      className="ml-auto text-green-400 font-orbitron text-xs"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >✓</motion.span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Fun Fact & Visualization Trigger after correct */}
        <AnimatePresence>
          {(isCorrect === true || (answered?.correct)) && (
            <motion.div
              className="mt-5 rounded-2xl p-5"
              style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            >
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-start gap-3 flex-1 min-w-[240px]">
                  <span className="text-2xl">🌟</span>
                  <div>
                    <span className="font-orbitron text-xs text-green-400 uppercase tracking-wider">Cadet's Fun Fact</span>
                    <p className="text-slate-300 font-inter text-sm mt-1 leading-relaxed">{question.funFact}</p>
                  </div>
                </div>

                <motion.button
                  className="glass px-4 py-2 rounded-xl text-cyan-400 hover:text-white border border-cyan-500/40 hover:border-cyan-400 transition-all font-orbitron text-xs flex items-center gap-2 self-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    audio.click();
                    setVisualization(question.visualization);
                  }}
                >
                  🔬 Why is this correct? Visualize Concept →
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation bar */}
      <div className="fixed bottom-4 left-0 right-0 z-40 px-4">
        <div className="max-w-4xl mx-auto glass rounded-2xl px-5 py-3 flex items-center justify-between">
          <motion.button
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-orbitron text-sm disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={goPrev}
            disabled={currentQuizIndex === 0}
            whileHover={{ x: -3 }}
            onMouseEnter={() => audio.hover()}
          >
            <FaChevronLeft className="text-xs" />
            Previous
          </motion.button>

          <div className="font-orbitron text-xs text-slate-500">
            Question {currentQuizIndex + 1} / {quizQuestions.length}
          </div>

          <motion.button
            className={`flex items-center gap-2 font-orbitron text-sm transition-colors
              ${canGoNext ? 'text-cyan-400 hover:text-white' : 'text-slate-600 cursor-not-allowed'}`}
            onClick={canGoNext ? goNext : undefined}
            disabled={!canGoNext}
            whileHover={canGoNext ? { x: 3 } : {}}
            onMouseEnter={() => { if (canGoNext) audio.hover(); }}
          >
            {currentQuizIndex === quizQuestions.length - 1 ? 'Truth or Bluff →' : 'Next'}
            <FaChevronRight className="text-xs" />
          </motion.button>
        </div>
      </div>

      {/* Viz Modal */}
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

export default QuizChallenge;
