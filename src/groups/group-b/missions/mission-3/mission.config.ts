import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-2-group-b',
  title: 'Mission 3: Lunar Lander Trajectories',
  subtitle: 'Descent & Touchdown Physics',
  description: 'Calculate lunar landing angles, retro-thrust control, and landing site safety.',
  duration: '30 min',
  difficulty: '⭐⭐⭐ Advanced',
  totalXP: 900,
  badge: 'Lunar Pilot',
  planetUnlocked: 'Moon Base Beta',
  icon: '🌕',
  color: '#8b5cf6',
  isUnlocked: false,
  nextMissionId: 'mission-3-group-b',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Descent Physics', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Landing Navigation', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Lunar Surface Facts', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
