import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-4-group-c',
  title: 'Mission 5: Warp Drive Dynamics',
  subtitle: 'Theoretical Alcubierre Metrics',
  description: 'Analyze negative energy requirements, space distortion metrics, and sub-light entry protocols.',
  duration: '45 min',
  difficulty: '⭐⭐⭐ Legendary',
  totalXP: 1200,
  badge: 'Warp Drive Architect',
  planetUnlocked: 'Hyperion Nexus',
  icon: '🌀',
  color: '#ec4899',
  isUnlocked: false,
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Alcubierre Metrics', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: 'Metric Tensors', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: 'Exotic Energy', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Badge', icon: '🏅' },
  ],
};
