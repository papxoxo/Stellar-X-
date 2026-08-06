import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-4-group-b',
  title: 'Mission 5: Deep Space Relays',
  subtitle: 'Laser Communications Network',
  description: 'Design deep-space optical communication relays for outer rim missions.',
  duration: '40 min',
  difficulty: '⭐⭐⭐ Master',
  totalXP: 1000,
  badge: 'Deep Space Comm Specialist',
  planetUnlocked: 'Relay Alpha',
  icon: '📡',
  color: '#ec4899',
  isUnlocked: false,
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Laser Arrays', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Signal Propagation', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Comm Physics', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
