import type { IntroScene } from '../../../../../types/mission';

export const introduction: IntroScene[] = [
  {
    id: 1,
    title: 'Welcome to Space Voyage',
    subtitle: 'Your cosmic adventure begins now',
    content: "Prepare for launch, Commander! You're about to explore the most incredible mysteries of our universe — from the speed of light to the secrets of distant planets.",
    icon: '🚀',
    bg: 'default',
  },
  {
    id: 2,
    title: 'Mission Objectives',
    subtitle: 'What you will achieve',
    content: "Complete 7 quiz challenges about space science, conquer 9 truth-or-bluff cosmic statements, and unlock the secrets that await in the stars. Earn XP, badges, and unlock new worlds!",
    icon: '🎯',
    bg: 'earth-orbit',
    objectives: ['Answer 7 quiz questions', 'Complete 9 truth-or-bluff challenges', 'Earn up to 850 XP', 'Unlock Moon Base Alpha', 'Earn the Space Voyage Explorer badge'],
  },
  {
    id: 3,
    title: 'Meet AIRA',
    subtitle: 'Your AI space companion',
    content: "I'm AIRA, your personal AI companion! I'll guide you through every challenge, give hints when you're stuck, celebrate your victories, and explain every concept through stunning visualizations. We're in this together, Cadet!",
    icon: '🤖',
    bg: 'galaxy',
    isAIRA: true,
  },
  {
    id: 4,
    title: 'Mission Instructions',
    subtitle: 'How to play',
    content: "Select answers from the mission cards below. Get it right on the first try for full XP! Wrong answers unlock helpful hints. After each question, the Stellar Visualization Agent will show you an interactive 3D explanation. Ready to launch?",
    icon: '📋',
    bg: 'default',
    instructions: [
      { icon: '🎯', text: 'Select the correct answer from the cards' },
      { icon: '⭐', text: 'Earn +50 XP for first-try correct answers' },
      { icon: '💡', text: 'Get hints on wrong answers (no penalty)' },
      { icon: '🔬', text: 'Watch interactive visualizations after each question' },
      { icon: '🏅', text: 'Earn badges and unlock new planets' },
    ],
  },
];
