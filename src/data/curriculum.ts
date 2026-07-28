// Space Voyage Curriculum Data
// DO NOT MODIFY: Content preserved exactly from provided Canva deck

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  funFact: string;
  hint: string;
  topic: string;
  background: BackgroundTheme;
  visualization: VisualizationKey;
  xpReward: number;
}

export interface TruthBluffQuestion {
  id: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
  funFact: string;
  topic: string;
  background: BackgroundTheme;
  visualization: VisualizationKey;
}

export type BackgroundTheme =
  | 'sun'
  | 'space-vacuum'
  | 'earth-orbit'
  | 'sun-color'
  | 'moon-surface'
  | 'uranus'
  | 'galaxy'
  | 'asteroid-field'
  | 'mars-landscape'
  | 'saturn'
  | 'deep-space'
  | 'red-giant';

export type VisualizationKey =
  | 'sunlight-journey'
  | 'sound-in-space'
  | 'iss-orbit'
  | 'sun-color-reveal'
  | 'chandrayaan-landing'
  | 'uranus-tilt'
  | 'light-speed'
  | 'asteroid-impact'
  | 'mars-canyon'
  | 'time-dilation'
  | 'saturn-rings'
  | 'mars-gravity'
  | 'mars-radiation'
  | 'red-giant-sun'
  | 'star-temperature'
  | 'olympus-mons';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "How long does sunlight take to travel from the Sun to Earth?",
    options: [
      "About 2 minutes",
      "About 8 minutes",
      "About 30 minutes",
      "About 1 hour"
    ],
    correctIndex: 1,
    funFact: "Light travels 150 million kilometers to reach us! Even at 299,792 km/s, the Sun's light takes about 8 minutes and 20 seconds to reach Earth.",
    hint: "Think about how far the Sun is — 150 million km away. Light is fast, but that's a HUGE distance!",
    topic: "Sunlight & Speed of Light",
    background: 'sun',
    visualization: 'sunlight-journey',
    xpReward: 50,
  },
  {
    id: 2,
    question: "Can sound travel through space?",
    options: [
      "Yes, very clearly",
      "Yes, but very faintly",
      "No, space is a vacuum",
      "Only near planets"
    ],
    correctIndex: 2,
    funFact: "Space is a vacuum — there are no air molecules to carry sound waves. That's why space is completely silent! Sound needs a medium (like air, water, or solid) to travel.",
    hint: "Sound needs something to travel through — like air or water. What does space have between objects?",
    topic: "Sound & Vacuum",
    background: 'space-vacuum',
    visualization: 'sound-in-space',
    xpReward: 50,
  },
  {
    id: 3,
    question: "How many sunrises does the ISS (International Space Station) see in one day?",
    options: [
      "4 sunrises",
      "8 sunrises",
      "16 sunrises",
      "24 sunrises"
    ],
    correctIndex: 2,
    funFact: "The ISS orbits Earth every 90 minutes at 28,000 km/h! That means astronauts aboard see 16 sunrises and 16 sunsets every 24 hours.",
    hint: "The ISS orbits Earth very fast — once every 90 minutes! How many times does it go around in 24 hours?",
    topic: "ISS & Orbital Mechanics",
    background: 'earth-orbit',
    visualization: 'iss-orbit',
    xpReward: 50,
  },
  {
    id: 4,
    question: "What color is the Sun when seen from space (outside Earth's atmosphere)?",
    options: [
      "Yellow",
      "Orange",
      "White",
      "Light Blue"
    ],
    correctIndex: 2,
    funFact: "From Earth, the Sun looks yellow because our atmosphere scatters blue light. But in space, without atmospheric interference, the Sun is actually brilliant white — it emits all wavelengths of visible light equally.",
    hint: "Earth's atmosphere plays tricks on us. It scatters certain wavelengths of light. What color does the Sun truly emit without any interference?",
    topic: "Sun's True Color",
    background: 'sun-color',
    visualization: 'sun-color-reveal',
    xpReward: 50,
  },
  {
    id: 5,
    question: "Which Indian space mission successfully landed near the Moon's South Pole?",
    options: [
      "Chandrayaan-1",
      "Chandrayaan-2",
      "Chandrayaan-3",
      "Mangalyaan"
    ],
    correctIndex: 2,
    funFact: "Chandrayaan-3 made history on August 23, 2023, becoming the first spacecraft to successfully land near the Moon's South Pole. India became the 4th nation to achieve a soft lunar landing!",
    hint: "This mission made India the first country to land near the Moon's mysterious South Pole. Which number Chandrayaan achieved this?",
    topic: "Chandrayaan-3 & Moon Exploration",
    background: 'moon-surface',
    visualization: 'chandrayaan-landing',
    xpReward: 50,
  },
  {
    id: 6,
    question: "Which planet in our Solar System rotates on its side with a 98° axial tilt?",
    options: [
      "Saturn",
      "Neptune",
      "Jupiter",
      "Uranus"
    ],
    correctIndex: 3,
    funFact: "Uranus has a 98° axial tilt, meaning it essentially spins on its side like a rolling ball! Scientists believe a massive collision with an Earth-sized object billions of years ago caused this extreme tilt.",
    hint: "One planet in our solar system is so tilted that it appears to roll along its orbit rather than spin upright. Its blue-green color might help you remember it!",
    topic: "Uranus & Planetary Science",
    background: 'uranus',
    visualization: 'uranus-tilt',
    xpReward: 50,
  },
  {
    id: 7,
    question: "How many times can light circle the entire Earth in just one second?",
    options: [
      "1 time",
      "3.5 times",
      "7.5 times",
      "15 times"
    ],
    correctIndex: 2,
    funFact: "Light travels at 299,792 km per second. Earth's circumference is about 40,075 km. So light can circle Earth approximately 7.5 times in a single second — making it the fastest thing in the universe!",
    hint: "Light travels 299,792 km every second. Earth's circumference is about 40,075 km. How many times would that go around?",
    topic: "Speed of Light",
    background: 'galaxy',
    visualization: 'light-speed',
    xpReward: 50,
  },
];

export const truthBluffQuestions: TruthBluffQuestion[] = [
  {
    id: 1,
    statement: "The asteroid that wiped out the dinosaurs was roughly the size of a city.",
    isTrue: true,
    explanation: "TRUE! The Chicxulub asteroid that caused the mass extinction 66 million years ago was approximately 10-15 kilometers wide — about the size of a city! It created a crater 150 km wide and triggered global climate catastrophe.",
    funFact: "The impact released energy equivalent to billions of nuclear bombs, causing wildfires, tsunamis, and a 'nuclear winter' that blocked sunlight for years.",
    topic: "Asteroid Impact",
    background: 'asteroid-field',
    visualization: 'asteroid-impact',
  },
  {
    id: 2,
    statement: "Mars has the longest canyon system in the entire Solar System.",
    isTrue: true,
    explanation: "TRUE! Valles Marineris on Mars stretches over 4,000 kilometers long, 200 km wide, and up to 7 km deep. By comparison, Earth's Grand Canyon is only 446 km long — making Valles Marineris nearly 10 times longer!",
    funFact: "Valles Marineris is so massive it could span the entire width of the United States from coast to coast!",
    topic: "Mars Canyons",
    background: 'mars-landscape',
    visualization: 'mars-canyon',
  },
  {
    id: 3,
    statement: "Time actually passes faster for astronauts on the ISS than for people on Earth.",
    isTrue: false,
    explanation: "BLUFF! According to Einstein's Special Relativity, time actually passes SLOWER for astronauts moving at high speed. The ISS travels at 28,000 km/h, causing astronauts to age slightly slower than people on Earth — though the difference is just milliseconds per year.",
    funFact: "After 6 months on the ISS, an astronaut is about 0.005 seconds younger than if they had stayed on Earth!",
    topic: "Time Dilation",
    background: 'deep-space',
    visualization: 'time-dilation',
  },
  {
    id: 4,
    statement: "Saturn's rings are made mostly of water ice.",
    isTrue: true,
    explanation: "TRUE! Saturn's spectacular rings are composed of approximately 90-95% water ice particles, mixed with some rocky debris and dust. The ice particles range in size from tiny grains to chunks as large as houses!",
    funFact: "Saturn's rings are incredibly thin — only about 10-100 meters thick despite spanning 282,000 kilometers in diameter. They're like a razor-thin sheet in space!",
    topic: "Saturn's Rings",
    background: 'saturn',
    visualization: 'saturn-rings',
  },
  {
    id: 5,
    statement: "If you traveled to Mars, you would weigh the same as you do on Earth.",
    isTrue: false,
    explanation: "BLUFF! Mars has only about 38% of Earth's gravity. So if you weigh 50 kg on Earth, you'd weigh just 19 kg on Mars! This weaker gravity means you could jump about 3 times higher on Mars.",
    funFact: "A Martian day is 24 hours and 37 minutes — almost exactly the same as Earth's. If you lived on Mars, your days would feel very familiar!",
    topic: "Mars Gravity",
    background: 'mars-landscape',
    visualization: 'mars-gravity',
  },
  {
    id: 6,
    statement: "Our Sun will eventually become a black hole when it runs out of fuel.",
    isTrue: false,
    explanation: "BLUFF! Our Sun is too small to become a black hole. In about 5 billion years, it will expand into a Red Giant (engulfing Mercury and Venus), then collapse into a White Dwarf — a small, dense, cooling stellar remnant. Only stars much more massive than our Sun can become black holes.",
    funFact: "When the Sun becomes a Red Giant, it will expand to about 200 times its current size — potentially reaching Earth's orbit!",
    topic: "Sun's Fate",
    background: 'red-giant',
    visualization: 'red-giant-sun',
  },
  {
    id: 7,
    statement: "Mars receives more harmful radiation than Earth because it lacks a strong magnetic field.",
    isTrue: true,
    explanation: "TRUE! Earth's magnetic field acts as a shield, deflecting harmful solar radiation and cosmic rays. Mars lost its global magnetic field billions of years ago, so its surface receives much higher levels of radiation — a major challenge for future human missions to Mars.",
    funFact: "Future Mars colonists would need radiation-proof habitats or would need to live underground to stay safe from the intense radiation bombardment.",
    topic: "Mars Radiation",
    background: 'mars-landscape',
    visualization: 'mars-radiation',
  },
  {
    id: 8,
    statement: "The hottest stars in the universe appear blue in color.",
    isTrue: true,
    explanation: "TRUE! A star's color tells us its surface temperature. Blue stars are the hottest (over 25,000°C), white stars are very hot, yellow stars like our Sun are medium (about 5,500°C), orange stars are cooler, and red stars are the coolest (around 3,000°C).",
    funFact: "Rigel in Orion is a blue supergiant with a surface temperature of about 12,000°C — more than twice as hot as our Sun!",
    topic: "Star Colors & Temperature",
    background: 'galaxy',
    visualization: 'star-temperature',
  },
  {
    id: 9,
    statement: "Olympus Mons on Mars is taller than Mount Everest on Earth.",
    isTrue: true,
    explanation: "TRUE! Olympus Mons is the tallest volcano in the Solar System, standing about 21.9 kilometers high — nearly 3 times the height of Mount Everest (8.85 km). It's so wide (600 km across) that if you stood on its slopes, the edges would be beyond the horizon!",
    funFact: "Olympus Mons is so enormous that an astronaut standing on its slopes wouldn't even realize they were on a volcano — it would look completely flat due to its gradual slope across such a vast area!",
    topic: "Olympus Mons",
    background: 'mars-landscape',
    visualization: 'olympus-mons',
  },
];

export const missionData = {
  id: 'space-voyage',
  title: 'Space Voyage',
  subtitle: 'Explore the Cosmos & Unlock Its Secrets',
  description: 'Journey through the universe discovering the incredible science of space, light, planets, and cosmic phenomena.',
  duration: '25-30 min',
  difficulty: 'Explorer',
  totalXP: 850,
  badge: 'Space Voyage Explorer',
  planetUnlocked: 'Moon Base Alpha',
  sections: [
    { id: 1, title: 'Introduction', subtitle: 'Welcome to Space Voyage', icon: '🚀', },
    { id: 2, title: 'Quiz Challenge', subtitle: '7 Mission Questions', icon: '🧠', },
    { id: 3, title: 'Truth or Bluff', subtitle: '9 Cosmic Statements', icon: '⚡', },
    { id: 4, title: 'Mission Accomplished', subtitle: 'Claim Your Badge', icon: '🏅', },
  ],
};
