import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-1-space-tech-explained',
  title: 'Mission 2: Space Tech Explained',
  subtitle: 'Spacecraft Systems & Propulsion',
  description: 'Understand rocket propulsion, ion thrusters, and satellite communication systems.',
  duration: '25 min',
  difficulty: '⭐⭐ Intermediate',
  totalXP: 850,
  badge: 'Space Tech Specialist',
  planetUnlocked: 'Orbital Tech Hub',
  icon: '🛰️',
  color: '#00d4ff',
  isUnlocked: false,
  nextMissionId: 'mission-2-group-b',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Space Tech Overview', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Propulsion Science', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Rocket Hardware', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
