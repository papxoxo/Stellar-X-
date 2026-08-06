import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-2-group-c',
  title: 'Mission 3: Relativistic Astrophysics',
  subtitle: 'Spacetime Curvature & Event Horizons',
  description: 'Study black hole gravitational lensing, event horizons, and time dilation.',
  duration: '35 min',
  difficulty: '⭐⭐⭐ Expert',
  totalXP: 950,
  badge: 'Relativity Master',
  planetUnlocked: 'Singularity Observatory',
  icon: '🕳️',
  color: '#8b5cf6',
  isUnlocked: false,
  nextMissionId: 'mission-3-group-c',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'General Relativity', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Spacetime Curvature', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Black Hole Physics', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
