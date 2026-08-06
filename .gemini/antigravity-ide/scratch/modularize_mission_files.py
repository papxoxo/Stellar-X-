import os

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

groups = ['group-a', 'group-b', 'group-c']

config_code = """import type { MissionConfig } from '../../../../types/mission';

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
"""

intro_code = """import type { IntroScene } from '../../../../types/mission';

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
"""

quizzes_code = """import type { QuizQuestion } from '../../../../types/mission';

export const quizzes: QuizQuestion[] = [
  {
    id: 1,
    question: "How long does sunlight take to travel from the Sun to Earth?",
    options: ["About 2 minutes", "About 8 minutes", "About 30 minutes", "About 1 hour"],
    correctIndex: 1,
    funFact: "Light travels 150 million kilometers to reach us! Even at 299,792 km/s, the Sun's light takes about 8 minutes and 20 seconds to reach Earth.",
    hint: "Think about how far the Sun is — 150 million km away. Light is fast, but that's a HUGE distance!",
    topic: "☀️ Sun & Light",
    background: 'sun',
    visualization: 'sunlight-journey',
    xpReward: 50,
  },
  {
    id: 2,
    question: "Can sound travel through space?",
    options: ["Yes, very clearly", "Yes, but very faintly", "No, space is a vacuum", "Only near planets"],
    correctIndex: 2,
    funFact: "Space is a vacuum — there are no air molecules to carry sound waves. That's why space is completely silent!",
    hint: "Sound needs something to travel through — like air or water. What does space have between objects?",
    topic: "⚡ Physics in Space",
    background: 'space-vacuum',
    visualization: 'sound-in-space',
    xpReward: 50,
  },
  {
    id: 3,
    question: "How many sunrises does the ISS (International Space Station) see in one day?",
    options: ["4 sunrises", "8 sunrises", "16 sunrises", "24 sunrises"],
    correctIndex: 2,
    funFact: "The ISS orbits Earth every 90 minutes at 28,000 km/h! Astronauts aboard see 16 sunrises and 16 sunsets every 24 hours.",
    hint: "The ISS orbits Earth very fast — once every 90 minutes!",
    topic: "🛰️ Space Stations",
    background: 'earth-orbit',
    visualization: 'iss-orbit',
    xpReward: 50,
  },
  {
    id: 4,
    question: "What color is the Sun when seen from space (outside Earth's atmosphere)?",
    options: ["Yellow", "Orange", "White", "Light Blue"],
    correctIndex: 2,
    funFact: "From Earth, the Sun looks yellow because our atmosphere scatters blue light. In space, the Sun is brilliant white.",
    hint: "Earth's atmosphere scatters blue light. What color does the Sun truly emit without interference?",
    topic: "🌌 Space Physics",
    background: 'sun-color',
    visualization: 'sun-color-reveal',
    xpReward: 50,
  },
  {
    id: 5,
    question: "Which Indian space mission successfully landed near the Moon's South Pole?",
    options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Mangalyaan"],
    correctIndex: 2,
    funFact: "Chandrayaan-3 made history on August 23, 2023, becoming the first spacecraft to land near the Moon's South Pole.",
    hint: "Which number Chandrayaan achieved this historic lunar landing?",
    topic: "🌙 Lunar Missions",
    background: 'moon-surface',
    visualization: 'chandrayaan-landing',
    xpReward: 50,
  },
  {
    id: 6,
    question: "Which planet in our Solar System rotates on its side with a 98° axial tilt?",
    options: ["Saturn", "Neptune", "Jupiter", "Uranus"],
    correctIndex: 3,
    funFact: "Uranus has a 98° axial tilt, meaning it essentially spins on its side like a rolling ball!",
    hint: "One planet in our solar system rolls along its orbit rather than spinning upright.",
    topic: "🪐 Planetary Science",
    background: 'uranus',
    visualization: 'uranus-tilt',
    xpReward: 50,
  },
  {
    id: 7,
    question: "How many times can light circle the entire Earth in just one second?",
    options: ["1 time", "3.5 times", "7.5 times", "15 times"],
    correctIndex: 2,
    funFact: "Light travels at 299,792 km per second. Earth's circumference is ~40,075 km. Light circles Earth 7.5 times in one second!",
    hint: "Light travels 299,792 km/s. Earth's circumference is ~40,075 km.",
    topic: "🌠 Astronomy Challenge",
    background: 'galaxy',
    visualization: 'light-speed',
    xpReward: 50,
  },
];
"""

truth_code = """import type { TruthBluffQuestion } from '../../../../types/mission';

export const truthOrBluff: TruthBluffQuestion[] = [
  {
    id: 1,
    statement: "The asteroid that wiped out the dinosaurs was roughly the size of a city.",
    isTrue: true,
    explanation: "TRUE! The Chicxulub asteroid was approximately 10-15 kilometers wide — about the size of a city!",
    funFact: "The impact created a crater 150 km wide and triggered global climate catastrophe.",
    topic: "Asteroid Impact",
    background: 'asteroid-field',
    visualization: 'asteroid-impact',
  },
  {
    id: 2,
    statement: "Mars has the longest canyon system in the entire Solar System.",
    isTrue: true,
    explanation: "TRUE! Valles Marineris on Mars is over 4,000 km long — nearly 10 times longer than Earth's Grand Canyon!",
    funFact: "Valles Marineris could span the entire width of the United States!",
    topic: "Mars Canyons",
    background: 'mars-landscape',
    visualization: 'mars-canyon',
  },
  {
    id: 3,
    statement: "Time actually passes faster for astronauts on the ISS than for people on Earth.",
    isTrue: false,
    explanation: "BLUFF! Due to high orbital speeds (28,000 km/h), time passes slightly SLOWER for ISS astronauts (Special Relativity).",
    funFact: "After 6 months on the ISS, an astronaut is about 0.005 seconds younger than if on Earth!",
    topic: "Time Dilation",
    background: 'deep-space',
    visualization: 'time-dilation',
  },
  {
    id: 4,
    statement: "Saturn's rings are made mostly of water ice.",
    isTrue: true,
    explanation: "TRUE! Saturn's rings are 90-95% water ice particles, ranging from tiny grains to house-sized chunks!",
    funFact: "Saturn's rings are only about 10-100 meters thick despite spanning 282,000 kilometers!",
    topic: "Saturn's Rings",
    background: 'saturn',
    visualization: 'saturn-rings',
  },
  {
    id: 5,
    statement: "If you traveled to Mars, you would weigh the same as you do on Earth.",
    isTrue: false,
    explanation: "BLUFF! Mars has ~38% of Earth's gravity. A 50 kg person weighs only 19 kg on Mars!",
    funFact: "You could jump 3 times higher on Mars!",
    topic: "Mars Gravity",
    background: 'mars-landscape',
    visualization: 'mars-gravity',
  },
  {
    id: 6,
    statement: "Our Sun will eventually become a black hole when it runs out of fuel.",
    isTrue: false,
    explanation: "BLUFF! Our Sun is too small to become a black hole. It will expand into a Red Giant, then become a White Dwarf.",
    funFact: "Only stars much more massive than our Sun can collapse into black holes.",
    topic: "Sun's Fate",
    background: 'red-giant',
    visualization: 'red-giant-sun',
  },
  {
    id: 7,
    statement: "Mars receives more harmful radiation than Earth because it lacks a strong magnetic field.",
    isTrue: true,
    explanation: "TRUE! Earth's magnetic field deflects solar radiation. Mars lost its magnetic field billions of years ago.",
    funFact: "Mars colonists would need radiation-proof habitats or underground bases.",
    topic: "Mars Radiation",
    background: 'mars-landscape',
    visualization: 'mars-radiation',
  },
  {
    id: 8,
    statement: "The hottest stars in the universe appear blue in color.",
    isTrue: true,
    explanation: "TRUE! Blue stars are the hottest (>25,000°C), while red stars are the coolest (~3,000°C).",
    funFact: "Rigel in Orion is a blue supergiant with a surface temperature of 12,000°C!",
    topic: "Star Colors & Temperature",
    background: 'galaxy',
    visualization: 'star-temperature',
  },
  {
    id: 9,
    statement: "Olympus Mons on Mars is taller than Mount Everest on Earth.",
    isTrue: true,
    explanation: "TRUE! Olympus Mons is 21.9 km high — nearly 3 times the height of Mount Everest!",
    funFact: "It is the tallest volcano in the entire Solar System.",
    topic: "Olympus Mons",
    background: 'mars-landscape',
    visualization: 'olympus-mons',
  },
];
"""

aira_code = """export const airaKnowledge = {
  missionId: 'stellar-voyage',
  companionName: 'AIRA',
  role: 'Cadet Flight AI Companion',
  hints: {
    sunlight: 'Remember that light travels fast, but 150 million kilometers is a huge distance!',
    sound: 'Sound needs air or solid material to vibrate through. Space is a vacuum!',
    iss: 'The ISS orbits Earth very quickly — once every 90 minutes!',
  },
  greetings: [
    "Welcome aboard, Cadet! I am AIRA, your flight companion.",
    "Ready to explore the mysteries of deep space?",
  ]
};

export default airaKnowledge;
"""

mission_entry_code = """import React from 'react';
import { useGameStore } from '../../../../shared/store/gameStore';
import IntroductionPage from '../../../../frontend/pages/IntroductionPage';
import QuizChallenge from '../../../../frontend/pages/QuizChallenge';
import TruthOrBluff from '../../../../frontend/pages/TruthOrBluff';
import MissionAccomplished from '../../../../frontend/pages/MissionAccomplished';

export const Mission: React.FC = () => {
  const { phase } = useGameStore();

  switch (phase) {
    case 'introduction':
      return <IntroductionPage />;
    case 'quiz':
      return <QuizChallenge />;
    case 'truth-or-bluff':
      return <TruthOrBluff />;
    case 'mission-accomplished':
      return <MissionAccomplished />;
    default:
      return <IntroductionPage />;
  }
};

export default Mission;
"""

index_code = """import type { MissionPackage } from '../../../../types/mission';
import { config } from './config';
import { introduction } from './content/introduction';
import { quizzes } from './content/quizzes';
import { truthOrBluff } from './content/truthOrBluff';
import Mission from './Mission';

export { config } from './config';
export { introduction } from './content/introduction';
export { quizzes } from './content/quizzes';
export { truthOrBluff } from './content/truthOrBluff';
export { Mission } from './Mission';

export const stellarVoyageMission: MissionPackage = {
  config,
  introduction,
  quizzes,
  truthOrBluff,
  EntryComponent: Mission,
};

export default stellarVoyageMission;
"""

for grp in groups:
    m_dir = os.path.join(SRC_DIR, 'groups', grp, 'missions', 'mission-1-stellar-voyage')
    
    with open(os.path.join(m_dir, 'config.ts'), 'w', encoding='utf-8') as fp:
        fp.write(config_code)
    with open(os.path.join(m_dir, 'content', 'introduction.ts'), 'w', encoding='utf-8') as fp:
        fp.write(intro_code)
    with open(os.path.join(m_dir, 'content', 'quizzes.ts'), 'w', encoding='utf-8') as fp:
        fp.write(quizzes_code)
    with open(os.path.join(m_dir, 'content', 'truthOrBluff.ts'), 'w', encoding='utf-8') as fp:
        fp.write(truth_code)
    with open(os.path.join(m_dir, 'aira', 'knowledge.ts'), 'w', encoding='utf-8') as fp:
        fp.write(aira_code)
    with open(os.path.join(m_dir, 'Mission.tsx'), 'w', encoding='utf-8') as fp:
        fp.write(mission_entry_code)
    with open(os.path.join(m_dir, 'index.ts'), 'w', encoding='utf-8') as fp:
        fp.write(index_code)

print("Modularized mission files successfully created for all groups.")
