import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-4-group-a',
  title: 'Mission 5: Stellar Horizons',
  subtitle: 'Exoplanets & Extra-Solar Frontiers',
  description: 'Survey exoplanetary systems and biosignature readings.',
  duration: '35 min',
  difficulty: '⭐⭐⭐ Master',
  totalXP: 1000,
  badge: 'Stellar Voyager Master',
  planetUnlocked: 'Exo Prime',
  icon: '🌌',
  color: '#ec4899',
  isUnlocked: false,
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Exoplanetary Survey', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Biosignature Optics', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Exoworld Realities', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
