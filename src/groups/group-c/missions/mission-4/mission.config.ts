import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-3-group-c',
  title: 'Mission 4: Quantum Optics & Deep Space',
  subtitle: 'Quantum Key Distribution in Orbits',
  description: 'Explore quantum encryption, satellite lasers, and deep space communication networks.',
  duration: '40 min',
  difficulty: '⭐⭐⭐ Master',
  totalXP: 1000,
  badge: 'Quantum Commander',
  planetUnlocked: 'Quantum Citadel',
  icon: '⚛️',
  color: '#fbbf24',
  isUnlocked: false,
  nextMissionId: 'mission-4-group-c',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Quantum Communication', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Quantum Optics', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Subatomic Space Science', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
