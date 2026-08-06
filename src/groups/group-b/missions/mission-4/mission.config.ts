import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-3-group-b',
  title: 'Mission 4: Autonomous Space Rovers',
  subtitle: 'AI Navigation & Computer Vision',
  description: 'Program autonomous rovers to navigate Martian terrain and hazardous boulders.',
  duration: '35 min',
  difficulty: '⭐⭐⭐ Expert',
  totalXP: 950,
  badge: 'Rover Architect',
  planetUnlocked: 'Ares Citadel',
  icon: '🤖',
  color: '#fbbf24',
  isUnlocked: false,
  nextMissionId: 'mission-4-group-b',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'AI Autonomy', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Rover Guidance', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Mars Robotics', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
