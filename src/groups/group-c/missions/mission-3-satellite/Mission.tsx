import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaRocket, FaRedo, FaMedal, FaBolt } from 'react-icons/fa';
import { useGameStore } from '../../../../shared/store/gameStore';
import StarFieldCanvas from '../../../../frontend/components/StarFieldCanvas';
import AIRAAssistant from '../../../../frontend/components/AIRAAssistant';
import SpaceshipDoorTransition from '../../../../frontend/components/SpaceshipDoorTransition';
import { audio } from '../../../../utils/audio';
import { useMissionState } from './MissionState';
import { MissionOverview } from './MissionOverview';
import { TOTAL_SLIDES, getSlideMeta } from './slides/manifest';
import { config } from './mission.config';
import type { SlideProps } from './slides/types';

// ─── Lazy-load slide components ────────────────────────────────────────────────
// Slides are registered here as their cinematic scenes are implemented; any
// index without an entry falls through to the placeholder, which surfaces the
// slide's manifest metadata and its governing spec.
const SlidePlaceholder = lazy(() => import('./slides/_placeholder/SlidePlaceholder'));
const Slide01 = lazy(() => import('./slides/slide-01/Slide'));
const Slide02 = lazy(() => import('./slides/slide-02/Slide'));
const Slide03 = lazy(() => import('./slides/slide-03/Slide'));
const Slide04 = lazy(() => import('./slides/slide-04/Slide'));
const Slide05 = lazy(() => import('./slides/slide-05/Slide'));
const Slide06 = lazy(() => import('./slides/slide-06/Slide'));
const Slide07 = lazy(() => import('./slides/slide-07/Slide'));
const Slide08 = lazy(() => import('./slides/slide-08/Slide'));
const Slide09 = lazy(() => import('./slides/slide-09/Slide'));
const Slide10 = lazy(() => import('./slides/slide-10/Slide'));
const Slide11 = lazy(() => import('./slides/slide-11/Slide'));
const Slide12 = lazy(() => import('./slides/slide-12/Slide'));
const Slide13 = lazy(() => import('./slides/slide-13/Slide'));

export type { SlideProps } from './slides/types';

const SLIDE_COMPONENTS: Record<number, React.LazyExoticComponent<React.FC<SlideProps>>> = {
  1: Slide01,
  2: Slide02,
  3: Slide03,
  4: Slide04,
  5: Slide05,
  6: Slide06,
  7: Slide07,
  8: Slide08,
  9: Slide09,
  10: Slide10,
  11: Slide11,
  12: Slide12,
  13: Slide13,
};

const CinematicLoader: React.FC = () => (
  <div className="w-full h-screen bg-[#020408] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
      <p className="font-orbitron text-cyan-400/60 text-xs tracking-[0.3em] uppercase font-light">
        Initializing Scene
      </p>
    </div>
  </div>
);

// ─── Mission Complete Screen ───────────────────────────────────────────────────
const MissionCompleteView: React.FC<{ onReplay: () => void; onFinishToLibrary: () => void }> = ({
  onReplay,
  onFinishToLibrary,
}) => {
  const { completeMission } = useGameStore();
  const [xpCounter, setXpCounter] = useState(0);
  const targetXP = config.totalXP;

  useEffect(() => {
    audio.missionComplete();
    audio.celebrate();
    audio.badgeUnlock();

    let current = 0;
    const increment = 25;
    const interval = setInterval(() => {
      current += increment;
      if (current >= targetXP) {
        setXpCounter(targetXP);
        audio.xpReward();
        clearInterval(interval);
      } else {
        setXpCounter(current);
        if (current % 100 === 0) audio.hover();
      }
    }, 30);

    return () => clearInterval(interval);
  }, [targetXP]);

  const handleFinishToLibrary = () => {
    audio.click();
    completeMission();
    onFinishToLibrary();
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[#020408] px-6 py-12">
      <StarFieldCanvas theme="default" />

      {/* Floating "+XP" ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute font-orbitron font-bold text-yellow-400/40 text-sm select-none"
            initial={{ x: `${15 + i * 15}%`, y: '80%', opacity: 0, scale: 0.8 }}
            animate={{ y: '20%', opacity: [0, 0.8, 0], scale: [0.8, 1.2, 1] }}
            transition={{
              duration: 3.5 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.6,
              ease: 'easeOut',
            }}
          >
            +100 XP
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative z-10 max-w-lg w-full text-center"
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      >
        <div className="glass-strong rounded-3xl p-8 md:p-10 border border-emerald-500/40 shadow-[0_0_60px_rgba(16,185,129,0.2)]">
          <motion.div
            className="text-7xl mb-4 inline-block"
            animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🛰️
          </motion.div>

          <span className="font-orbitron text-xs text-emerald-400 uppercase tracking-[0.4em] block mb-2 font-bold">
            Mission Complete
          </span>

          <h1 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-3">
            {config.badge}
          </h1>

          <p className="font-inter text-slate-300 text-sm leading-relaxed mb-6">
            "You followed STELLAR-1 from the clean room to its final orbit. That is the whole job."
          </p>

          {/* XP & Badge */}
          <div className="glass rounded-2xl p-5 mb-8 text-left space-y-4 border border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/20 border border-yellow-400/40 flex items-center justify-center text-yellow-400 text-xl shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                  <FaBolt />
                </div>
                <div>
                  <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    XP Reward Earned
                  </p>
                  <p className="font-orbitron font-bold text-2xl text-yellow-400">
                    +{xpCounter}{' '}
                    <span className="text-sm font-normal text-slate-300">XP</span>
                  </p>
                </div>
              </div>
              <motion.span
                className="font-orbitron text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full font-bold"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ✓ Claimed
              </motion.span>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 text-lg">
                <FaMedal />
              </div>
              <div>
                <p className="font-orbitron text-xs font-bold text-cyan-300">
                  {config.badge} Badge
                </p>
                <p className="font-inter text-[11px] text-slate-400">
                  {config.planetUnlocked} Unlocked
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleFinishToLibrary}
              className="btn-primary flex items-center justify-center gap-2.5 py-3.5 font-orbitron font-bold text-sm shadow-[0_0_30px_rgba(0,212,255,0.4)] cursor-pointer"
            >
              <FaRocket />
              Continue to Mission Library
            </button>

            <button
              onClick={() => {
                audio.click();
                onReplay();
              }}
              className="glass px-5 py-3 rounded-2xl font-orbitron text-xs font-bold text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FaRedo />
              Replay Mission
            </button>
          </div>
        </div>
      </motion.div>

      <AIRAAssistant />
    </div>
  );
};

// ─── Main Mission Orchestrator ─────────────────────────────────────────────────
export const Mission: React.FC = () => {
  const { setPhase } = useGameStore();
  const {
    viewMode,
    currentSlide,
    completedSlides,
    isCompleted,
    totalSlides,
    handlePrimaryAction,
    restartMission,
    nextSlide,
    prevSlide,
    backToOverview,
    selectSlide,
  } = useMissionState(TOTAL_SLIDES);

  const [doorActive, setDoorActive] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  // Airlock transition only for major view changes, not slide-to-slide.
  const triggerDoorTransition = (action: () => void) => {
    audio.navigation();
    setPendingAction(() => action);
    setDoorActive(true);
  };

  const handleDoorMiddle = () => {
    if (pendingAction) pendingAction();
  };

  const handleDoorComplete = () => {
    setDoorActive(false);
    setPendingAction(null);
  };

  const handleNextSlide = () => {
    audio.click();
    nextSlide();
  };

  const handlePrevSlide = () => {
    audio.click();
    prevSlide();
  };

  const SlideComponent = SLIDE_COMPONENTS[currentSlide] ?? SlidePlaceholder;
  const slideMeta = getSlideMeta(currentSlide);

  return (
    <div className="relative w-full min-h-screen bg-[#020408] overflow-hidden">
      <SpaceshipDoorTransition
        isActive={doorActive}
        onTransitionMiddle={handleDoorMiddle}
        onComplete={handleDoorComplete}
      />

      <AnimatePresence mode="wait">
        {viewMode === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <MissionOverview
              onBegin={() => triggerDoorTransition(handlePrimaryAction)}
              onRestart={() => triggerDoorTransition(restartMission)}
              completedSlides={completedSlides}
              totalSlides={totalSlides}
              currentSlide={currentSlide}
              isCompleted={isCompleted}
              onSelectSlide={(slideIdx) => triggerDoorTransition(() => selectSlide(slideIdx))}
            />
          </motion.div>
        )}

        {viewMode === 'slides' && (
          <motion.div
            key="slides-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-screen relative bg-[#020408]"
          >
            {/* Back to Mission Control Hub */}
            <button
              onClick={() => triggerDoorTransition(backToOverview)}
              className="absolute top-5 left-5 z-50 flex items-center gap-2 glass px-3.5 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-[10px] font-bold cursor-pointer"
            >
              <FaArrowLeft className="text-[10px]" />
              Mission Hub
            </button>

            {/* Slide identity chip */}
            <div className="absolute top-5 right-5 z-50 glass px-3.5 py-2 rounded-xl pointer-events-none">
              <span className="font-orbitron text-[10px] text-cyan-400 font-bold tracking-widest uppercase">
                {String(currentSlide).padStart(2, '0')} · {slideMeta.title}
              </span>
            </div>

            {/* Slide-to-slide cross-fade */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`slide-${currentSlide}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full h-full"
              >
                <Suspense fallback={<CinematicLoader />}>
                  <SlideComponent
                    onNext={handleNextSlide}
                    onPrev={handlePrevSlide}
                    slideIndex={currentSlide}
                    totalSlides={totalSlides}
                  />
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {viewMode === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MissionCompleteView
              onReplay={() => triggerDoorTransition(restartMission)}
              onFinishToLibrary={() => triggerDoorTransition(() => setPhase('mission-library'))}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Mission;
