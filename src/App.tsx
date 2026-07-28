import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from './store/gameStore';
import LandingPage from './pages/LandingPage';
import MissionLibrary from './pages/MissionLibrary';
import ModuleOverview from './pages/ModuleOverview';
import IntroductionPage from './pages/IntroductionPage';
import QuizChallenge from './pages/QuizChallenge';
import TruthOrBluff from './pages/TruthOrBluff';
import MissionAccomplished from './pages/MissionAccomplished';
import './index.css';

const PAGE_TRANSITIONS = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.98 },
  transition: { duration: 0.4, ease: 'easeInOut' as const },
};

const App: React.FC = () => {
  const { phase } = useGameStore();

  const renderPage = () => {
    switch (phase) {
      case 'landing':         return <LandingPage />;
      case 'mission-library': return <MissionLibrary />;
      case 'module-overview': return <ModuleOverview />;
      case 'introduction':    return <IntroductionPage />;
      case 'quiz':            return <QuizChallenge />;
      case 'truth-or-bluff':  return <TruthOrBluff />;
      case 'mission-accomplished': return <MissionAccomplished />;
      default:                return <LandingPage />;
    }
  };

  return (
    <div className="app" style={{ background: '#050510', minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          {...PAGE_TRANSITIONS}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default App;
