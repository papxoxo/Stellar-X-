import os

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

groups = ['group-a', 'group-b', 'group-c']

mission_entry_code = """import React from 'react';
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
"""

for grp in groups:
    m_file = os.path.join(SRC_DIR, 'groups', grp, 'missions', 'mission-1-stellar-voyage', 'Mission.tsx')
    with open(m_file, 'w', encoding='utf-8') as fp:
        fp.write(mission_entry_code)

print("Updated Mission.tsx imports for all groups.")
