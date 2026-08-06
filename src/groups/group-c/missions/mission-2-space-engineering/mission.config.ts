import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-2-space-engineering',
  title: 'Mission 2: Space Engineering',
  subtitle: 'Orbital Mechanics & Structural Design',
  description: 'Master space structural engineering, thermal shields, and gravity assist maneuvers.',
  duration: '30 min',
  difficulty: '⭐⭐⭐ Advanced',
  totalXP: 1000,
  badge: 'Aerospace Engineer',
  planetUnlocked: 'Station Zenith',
  icon: '⚙️',
  color: '#00d4ff',
  isUnlocked: true,
  nextMissionId: 'mission-3',
  sections: [
    { id: 1, title: 'Slide 1: Mission Briefing', subtitle: 'Overview', icon: '🚀' },
    { id: 2, title: 'Slide 2: Structural Integrity', subtitle: 'Materials & Stress', icon: '📐' },
    { id: 3, title: 'Slide 3: Thermal Protection', subtitle: 'Heat Shields', icon: '🔥' },
    { id: 4, title: 'Slide 4: Propulsion Systems', subtitle: 'Thrust & Impulse', icon: '⚡' },
    { id: 5, title: 'Slide 5: Orbital Mechanics', subtitle: 'Trajectories', icon: '🌌' },
    { id: 6, title: 'Slide 6: Gravity Assist', subtitle: 'Slingshot Maneuver', icon: '🪐' },
    { id: 7, title: 'Slide 7: Life Support Systems', subtitle: 'Environmental Control', icon: '🌱' },
    { id: 8, title: 'Slide 8: Power & Solar Arrays', subtitle: 'Energy Management', icon: '☀️' },
    { id: 9, title: 'Slide 9: Communication Relay', subtitle: 'Signal Transmission', icon: '📡' },
    { id: 10, title: 'Slide 10: Mission Wrap-Up', subtitle: 'Final Debrief', icon: '🏅' },
  ],
};
