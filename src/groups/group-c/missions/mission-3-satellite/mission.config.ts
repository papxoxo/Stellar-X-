import type { MissionConfig } from '../../../../types/mission';

export const config: MissionConfig = {
  id: 'mission-3-satellite',
  title: 'Mission 3: Satellite',
  subtitle: 'The Life of STELLAR-1',
  description:
    'Follow one satellite from the clean room to the graveyard orbit — build it, test it, launch it, operate it, and decide when to let it go.',
  duration: '10 min',
  difficulty: '⭐⭐⭐ Advanced',
  totalXP: 1000,
  badge: 'Satellite Systems Engineer',
  planetUnlocked: 'Orbital Assembly Bay',
  icon: '🛰️',
  color: '#00d4ff',
  isUnlocked: true,
  nextMissionId: 'mission-4',
  sections: [
    { id: 1, title: 'Slide 1: Meet STELLAR-1', subtitle: 'What is a satellite?', icon: '🛰️' },
    { id: 2, title: 'Slide 2: Why Satellites?', subtitle: 'Why they matter', icon: '🌃' },
    { id: 3, title: 'Slide 3: Satellite Family', subtitle: 'Types & orbits', icon: '🪐' },
    { id: 4, title: "Slide 4: What's Inside?", subtitle: 'Satellite parts', icon: '🔩' },
    { id: 5, title: 'Slide 5: Body & Brain', subtitle: 'Bus vs payload', icon: '🧠' },
    { id: 6, title: 'Slide 6: Built in India', subtitle: 'The ISRO ecosystem', icon: '🇮🇳' },
    { id: 7, title: 'Slide 7: Testing', subtitle: 'Surviving launch & space', icon: '🧪' },
    { id: 8, title: 'Slide 8: Launch', subtitle: 'Getting into orbit', icon: '🚀' },
    { id: 9, title: 'Slide 9: Daily Life', subtitle: 'Satellite operations', icon: '📡' },
    { id: 10, title: 'Slide 10: Getting Old', subtitle: 'End of mission', icon: '⏳' },
    { id: 11, title: 'Slide 11: Satellite Graveyard', subtitle: 'Disposal', icon: '🪦' },
    { id: 12, title: 'Slide 12: Complete Life Cycle', subtitle: 'Big-picture recap', icon: '🔄' },
    { id: 13, title: 'Slide 13: Mission Control Challenge', subtitle: 'Engineering decision', icon: '🏅' },
  ],
};

export default config;
