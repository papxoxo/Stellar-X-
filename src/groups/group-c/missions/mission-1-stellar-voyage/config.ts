import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'stellar-voyage',
  title: 'Mission 1: Stellar Voyage',
  subtitle: 'Explore the Cosmos & Unlock Its Secrets',
  description: 'Journey through the universe discovering the incredible science of space, light, planets, and cosmic phenomena.',
  duration: '25-30 min',
  difficulty: '⭐⭐ Intermediate',
  totalXP: 850,
  badge: 'Space Voyage Explorer',
  planetUnlocked: 'Moon Base Alpha',
  icon: '🚀',
  color: '#00d4ff',
  isUnlocked: true,
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Welcome to Space Voyage', icon: '🚀' },
    { id: 2, title: 'Quiz Challenge', subtitle: '7 Mission Questions', icon: '🧠' },
    { id: 3, title: 'Truth or Bluff', subtitle: '9 Cosmic Statements', icon: '⚡' },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Your Badge', icon: '🏅' },
  ],
};

export default config;
