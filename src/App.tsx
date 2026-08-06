import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from './shared/store/gameStore';
import type { GamePhase } from './shared/store/gameStore';
import LandingPage from './frontend/pages/LandingPage';
import MissionLibrary from './frontend/pages/MissionLibrary';
import ModuleOverview from './frontend/pages/ModuleOverview';
import IntroductionPage from './frontend/pages/IntroductionPage';
import QuizChallenge from './frontend/pages/QuizChallenge';
import TruthOrBluff from './frontend/pages/TruthOrBluff';
import MissionAccomplished from './frontend/pages/MissionAccomplished';
import MissionPlaceholder from './frontend/pages/MissionPlaceholder';
import SpaceshipDoorTransition from './frontend/components/SpaceshipDoorTransition';
import './index.css';

import { missionRegistry } from './engine/MissionRegistry';

const App: React.FC = () => {
  const { phase } = useGameStore();
  const [activePhase, setActivePhase] = useState<GamePhase>(phase);
  const [targetPhase, setTargetPhase] = useState<GamePhase | null>(null);
  const [isDoorTransitioning, setIsDoorTransitioning] = useState<boolean>(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setActivePhase(phase);
      return;
    }

    if (phase !== activePhase && !isDoorTransitioning) {
      setTargetPhase(phase);
      setIsDoorTransitioning(true);
    }
  }, [phase, activePhase, isDoorTransitioning]);

  const handleTransitionMiddle = () => {
    if (targetPhase) {
      setActivePhase(targetPhase);
    }
  };

  const handleTransitionComplete = () => {
    setIsDoorTransitioning(false);
    setTargetPhase(null);
  };

  const renderPage = () => {
    const activePkg = missionRegistry.getActiveMission();
    const Entry = activePkg?.EntryComponent;

    switch (activePhase) {
      case 'landing':              return <LandingPage />;
      case 'mission-library':      return <MissionLibrary />;
      case 'module-overview':      return <ModuleOverview />;
      case 'introduction':
      case 'quiz':
      case 'truth-or-bluff':
      case 'mission-accomplished':
        if (Entry) return <Entry />;
        break;
      case 'mission-placeholder':  return <MissionPlaceholder />;
    }

    switch (activePhase) {
      case 'introduction':         return <IntroductionPage />;
      case 'quiz':                 return <QuizChallenge />;
      case 'truth-or-bluff':       return <TruthOrBluff />;
      case 'mission-accomplished': return <MissionAccomplished />;
      default:                     return <LandingPage />;
    }
  };

  return (
    <div className="app bg-[#050510] min-h-screen overflow-hidden relative">
      <SpaceshipDoorTransition
        isActive={isDoorTransitioning}
        onTransitionMiddle={handleTransitionMiddle}
        onComplete={handleTransitionComplete}
      />
      
      {/* CAMERA MOVEMENT & METALLIC VIBRATION VIEWPORT CONTAINER */}
      <motion.div
        key={activePhase}
        animate={
          isDoorTransitioning
            ? {
                scale: [1, 1.025, 1.025, 1],
                x: [0, -1.5, 1.5, -1, 0.5, 0],
              }
            : { scale: 1, x: 0 }
        }
        transition={
          isDoorTransitioning
            ? {
                scale: { duration: 1.4, times: [0, 0.35, 0.7, 1], ease: 'easeInOut' },
                x: { duration: 0.45, ease: 'linear' },
              }
            : { duration: 0.2 }
        }
        className="w-full min-h-screen"
      >
        {renderPage()}
      </motion.div>
    </div>
  );
};

export default App;
