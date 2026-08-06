import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-1-space-secret',
  title: 'Mission 2: Space Secrets',
  subtitle: 'Cosmic Phenomena & Gravity Wells',
  description: 'Discover hidden secrets of gravitational lensing and planetary orbits.',
  duration: '20 min',
  difficulty: '⭐ Beginner',
  totalXP: 800,
  badge: 'Space Secret Explorer',
  planetUnlocked: 'Cosmo Outpost 1',
  icon: '🌌',
  color: '#00d4ff',
  isUnlocked: false,
  nextMissionId: 'mission-2-group-a',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Space Secrets Unveiled', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: '6 Mystery Questions', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: '8 Secret Facts', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
