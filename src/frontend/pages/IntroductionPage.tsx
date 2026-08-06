import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRocket, FaArrowRight } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import R3FQuizEnvironmentCanvas from '../../shared/graphics/environment/R3FQuizEnvironmentCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

const INTRO_SCENES = [
  {
    id: 1,
    title: 'Welcome to Space Voyage',
    subtitle: 'Your cosmic adventure begins now',
    content: "Prepare for launch, Commander! You're about to explore the most incredible mysteries of our universe — from the speed of light to the secrets of distant planets.",
    icon: '🚀',
    bg: 'default' as const,
  },
  {
    id: 2,
    title: 'Mission Objectives',
    subtitle: 'What you will achieve',
    content: "Complete 7 quiz challenges about space science, conquer 9 truth-or-bluff cosmic statements, and unlock the secrets that await in the stars. Earn XP, badges, and unlock new worlds!",
    icon: '🎯',
    bg: 'earth-orbit' as const,
    objectives: ['Answer 7 quiz questions', 'Complete 9 truth-or-bluff challenges', 'Earn up to 850 XP', 'Unlock Moon Base Alpha', 'Earn the Space Voyage Explorer badge'],
  },
  {
    id: 3,
    title: 'Meet AIRA',
    subtitle: 'Your AI space companion',
    content: "I'm AIRA, your personal AI companion! I'll guide you through every challenge, give hints when you're stuck, celebrate your victories, and explain every concept through stunning visualizations. We're in this together, Cadet!",
    icon: '🤖',
    bg: 'galaxy' as const,
    isAIRA: true,
  },
  {
    id: 4,
    title: 'Mission Instructions',
    subtitle: 'How to play',
    content: "Select answers from the mission cards below. Get it right on the first try for full XP! Wrong answers unlock helpful hints. After each question, the Stellar Visualization Agent will show you an interactive 3D explanation. Ready to launch?",
    icon: '📋',
    bg: 'default' as const,
    instructions: [
      { icon: '🎯', text: 'Select the correct answer from the cards' },
      { icon: '⭐', text: 'Earn +50 XP for first-try correct answers' },
      { icon: '💡', text: 'Get hints on wrong answers (no penalty)' },
      { icon: '🔬', text: 'Watch interactive visualizations after each question' },
      { icon: '🏅', text: 'Earn badges and unlock new planets' },
    ],
  },
];

const IntroductionPage: React.FC = () => {
  const { setPhase, setAIRAMessage, getCurrentMission } = useGameStore();
  const [currentScene, setCurrentScene] = useState(0);

  const currentMission = getCurrentMission();
  const introScenes = currentMission.introduction;
  const scene = introScenes[currentScene] || introScenes[0] || {
    id: 1,
    title: 'Welcome',
    subtitle: 'Space Voyage',
    content: 'Prepare for launch, Commander!',
    icon: '🚀',
    bg: 'default' as const,
  };

  useEffect(() => {
    const msgs: Record<number, [string, 'greeting' | 'explain' | 'idle']> = {
      0: [`Launching ${currentMission.config.title}! Buckle up, Cadet — it's going to be an amazing journey! 🚀`, 'greeting'],
      1: ["Here's what we're going to do! This mission has quiz challenges, truth-or-bluff rounds, and epic visualizations!", 'explain'],
      2: ["Hi Cadet! I'm AIRA! 👋 I'll be right here with you throughout the entire mission. You can always tap me for hints!", 'greeting'],
      3: ["Ready? Let's launch the quiz! Remember — I'm always here if you need help. You've got this, Cadet! 💪", 'idle'],
    };
    const [msg, mode] = msgs[currentScene] || msgs[0];
    setAIRAMessage(msg, mode);
  }, [currentScene, currentMission.config.title]);

  const next = () => {
    if (currentScene < introScenes.length - 1) {
      setCurrentScene(s => s + 1);
    } else {
      setPhase('quiz');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center">
      <R3FQuizEnvironmentCanvas topic={scene.title} questionTitle={scene.subtitle} />

      {/* Top Left Navigation: Back to Mission Control */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => setPhase('module-overview')}
          className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-bold"
        >
          ⬅ Back to Mission Control
        </button>
      </div>

      {/* Scene indicator */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
        {introScenes.map((_: unknown, i: number) => (
          <motion.div
            key={i}
            className="rounded-full transition-all"
            animate={{
              width: i === currentScene ? 24 : 8,
              height: 8,
              backgroundColor: i === currentScene ? '#00d4ff' : i < currentScene ? '#22c55e' : 'rgba(255,255,255,0.2)',
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          />
        ))}
      </div>

      <div className="relative z-10 px-6 py-16 max-w-3xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -30 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            {/* Icon or AIRA Avatar */}
            {scene.isAIRA ? (
              <motion.div
                className="flex justify-center mb-6"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex flex-col items-center">
                  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 6px 20px rgba(0, 212, 255, 0.5))' }}>
                    <defs>
                      <radialGradient id="airaHeadGradIntro" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="60%" stopColor="#e1f1fc" />
                        <stop offset="100%" stopColor="#b6dcf7" />
                      </radialGradient>
                      <linearGradient id="airaEarGradIntro" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#9ecded" />
                      </linearGradient>
                      <radialGradient id="airaScreenGradIntro" cx="40%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#1e2a3a" />
                        <stop offset="70%" stopColor="#111823" />
                        <stop offset="100%" stopColor="#090d14" />
                      </radialGradient>
                      <linearGradient id="airaGlowLightIntro" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#80f3ff" />
                        <stop offset="100%" stopColor="#00d4ff" />
                      </linearGradient>
                    </defs>
                    <path d="M 22 28 C 18 16, 26 8, 28 10 C 30 12, 28 26, 26 36 Z" fill="url(#airaEarGradIntro)" />
                    <ellipse cx="23" cy="38" rx="5" ry="8" fill="#9ecded" />
                    <path d="M 78 28 C 82 16, 74 8, 72 10 C 70 12, 72 26, 74 36 Z" fill="url(#airaEarGradIntro)" />
                    <ellipse cx="77" cy="38" rx="5" ry="8" fill="#9ecded" />
                    <rect x="12" y="14" width="76" height="72" rx="36" fill="url(#airaHeadGradIntro)" />
                    <path d="M 24 24 Q 50 16 76 24" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
                    <rect x="22" y="28" width="56" height="44" rx="20" fill="url(#airaScreenGradIntro)" stroke="#8bc5eb" strokeWidth="1.2" strokeOpacity="0.6" />
                    <path d="M 26 34 Q 38 30 50 32" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
                    <ellipse cx="38" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLightIntro)" />
                    <ellipse cx="62" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLightIntro)" />
                    <path d="M 43 59 Q 50 65 57 59" stroke="url(#airaGlowLightIntro)" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                  <div className="mt-1 font-orbitron text-xs font-bold tracking-widest text-cyan-300 px-3 py-0.5 rounded-full" style={{ background: 'rgba(10, 20, 35, 0.75)', border: '1px solid rgba(0, 212, 255, 0.3)' }}>
                    AIRA
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="text-7xl text-center mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                {scene.icon}
              </motion.div>
            )}

            {/* Labels */}
            <div className="text-center mb-2">
              <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">
                {scene.subtitle}
              </span>
            </div>
            <h1 className="font-orbitron text-3xl md:text-4xl font-bold text-white text-center mb-6">
              {scene.title}
            </h1>

            {/* Content */}
            <p className="text-slate-300 font-inter text-lg leading-relaxed text-center mb-8 max-w-xl mx-auto">
              {scene.content}
            </p>

            {/* Objectives list */}
            {scene.objectives && (
              <div className="grid gap-3 mb-8">
                {scene.objectives.map((obj: string, i: number) => (
                  <motion.div
                    key={obj}
                    className="flex items-center gap-3 glass rounded-xl px-4 py-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#fff' }}>
                      {i + 1}
                    </div>
                    <span className="text-slate-300 font-inter">{obj}</span>
                    <span className="ml-auto text-green-400">✓</span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Instructions */}
            {scene.instructions && (
              <div className="grid gap-3 mb-8">
                {scene.instructions.map((inst: { icon: string; text: string }, i: number) => (
                  <motion.div
                    key={inst.text}
                    className="flex items-center gap-4 glass rounded-xl px-4 py-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-xl">{inst.icon}</span>
                    <span className="text-slate-300 font-inter">{inst.text}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              {currentScene > 0 ? (
                <button
                  className="btn-secondary text-sm py-3 px-6"
                  onClick={() => setCurrentScene(s => s - 1)}
                >
                  ← Previous
                </button>
              ) : (
                <div />
              )}

              <motion.button
                className="btn-primary flex items-center gap-3 text-base px-8 py-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={next}
              >
                {currentScene === INTRO_SCENES.length - 1 ? (
                  <>
                    <FaRocket />
                    Begin Quiz
                  </>
                ) : (
                  <>
                    Next
                    <FaArrowRight className="text-sm" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default IntroductionPage;
