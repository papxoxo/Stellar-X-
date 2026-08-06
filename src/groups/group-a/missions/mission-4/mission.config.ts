import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-3-group-a',
  title: 'Mission 4: Deep Space Exploration',
  subtitle: 'Beyond the Kuiper Belt',
  description: 'Explore deep space probes and interstellar communication.',
  duration: '30 min',
  difficulty: '⭐⭐⭐ Advanced',
  totalXP: 900,
  badge: 'Deep Space Scout',
  planetUnlocked: 'Voyager Beacon',
  icon: '☄️',
  color: '#fbbf24',
  isUnlocked: false,
  nextMissionId: 'mission-4-group-a',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Deep Space Flight', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Probes & Waves', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Interstellar Science', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
