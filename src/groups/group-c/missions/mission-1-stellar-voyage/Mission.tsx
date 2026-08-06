import React from 'react';
import { useGameStore } from '../../../../shared/store/gameStore';
import IntroductionPage from '../../../../frontend/pages/IntroductionPage';
import QuizChallenge from '../../../../frontend/pages/QuizChallenge';
import TruthOrBluff from '../../../../frontend/pages/TruthOrBluff';
import MissionAccomplished from '../../../../frontend/pages/MissionAccomplished';

export const Mission: React.FC = () => {
  const { phase } = useGameStore();

  switch (phase) {
    case 'introduction':
      return <IntroductionPage />;
    case 'quiz':
      return <QuizChallenge />;
    case 'truth-or-bluff':
      return <TruthOrBluff />;
    case 'mission-accomplished':
      return <MissionAccomplished />;
    default:
      return <IntroductionPage />;
  }
};

export default Mission;
