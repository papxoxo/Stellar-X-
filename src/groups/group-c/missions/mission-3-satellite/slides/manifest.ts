/**
 * Slide manifest for Mission 3: Satellite.
 *
 * Single source of truth for slide metadata — consumed by the Mission Control
 * Hub timeline, the slide placeholder, and the in-slide HUD. Each entry mirrors
 * the header of its `slides/slide-NN/slide-NN.md` specification.
 */

export interface SlideMeta {
  index: number;
  /** Slide title, as written in the spec. */
  title: string;
  /** The single idea the slide teaches. */
  coreIdea: string;
  /** Name of the slide's interactive simulation. */
  simulation: string;
  /** Position in the 10-minute session. */
  time: string;
  icon: string;
  /** Which act of the mission this slide belongs to. */
  act: 1 | 2 | 3 | 4 | 5;
}

export const SLIDES: SlideMeta[] = [
  {
    index: 1,
    title: 'Meet STELLAR-1',
    coreIdea: 'What is a satellite?',
    simulation: 'Object identification — Moon / Earth / STELLAR-1',
    time: '0:00–0:45',
    icon: '🛰️',
    act: 1,
  },
  {
    index: 2,
    title: 'Why Satellites?',
    coreIdea: 'Why they matter',
    simulation: 'Blackout switchboard',
    time: '0:45–1:30',
    icon: '🌃',
    act: 1,
  },
  {
    index: 3,
    title: 'Satellite Family',
    coreIdea: 'Types & orbits',
    simulation: 'Orbit dial',
    time: '1:30–2:15',
    icon: '🪐',
    act: 2,
  },
  {
    index: 4,
    title: "What's Inside?",
    coreIdea: 'Satellite parts',
    simulation: 'Assembly bench',
    time: '2:15–3:15',
    icon: '🔩',
    act: 2,
  },
  {
    index: 5,
    title: 'Body & Brain',
    coreIdea: 'Bus vs payload',
    simulation: 'Bus / payload sorter',
    time: '3:15–3:45',
    icon: '🧠',
    act: 2,
  },
  {
    index: 6,
    title: 'Built in India',
    coreIdea: 'The ISRO ecosystem',
    simulation: 'Facility map + timeline',
    time: '3:45–4:30',
    icon: '🇮🇳',
    act: 3,
  },
  {
    index: 7,
    title: 'Testing',
    coreIdea: 'Surviving launch & space',
    simulation: 'Test chamber',
    time: '4:30–5:15',
    icon: '🧪',
    act: 3,
  },
  {
    index: 8,
    title: 'Launch',
    coreIdea: 'Getting into orbit',
    simulation: 'Launch console',
    time: '5:15–6:00',
    icon: '🚀',
    act: 3,
  },
  {
    index: 9,
    title: 'Daily Life',
    coreIdea: 'Satellite operations',
    simulation: 'Ground station ops',
    time: '6:00–6:45',
    icon: '📡',
    act: 4,
  },
  {
    index: 10,
    title: 'Getting Old',
    coreIdea: 'End of mission',
    simulation: 'Degradation scrubber',
    time: '6:45–7:45',
    icon: '⏳',
    act: 4,
  },
  {
    index: 11,
    title: 'Satellite Graveyard',
    coreIdea: 'Disposal',
    simulation: 'Disposal decision',
    time: '7:45–8:45',
    icon: '🪦',
    act: 4,
  },
  {
    index: 12,
    title: 'Complete Life Cycle',
    coreIdea: 'Big-picture recap',
    simulation: 'Timeline reassembly',
    time: '8:45–9:30',
    icon: '🔄',
    act: 5,
  },
  {
    index: 13,
    title: 'Mission Control Challenge',
    coreIdea: 'Engineering decision',
    simulation: 'Full design brief',
    time: '9:30–10:00',
    icon: '🏅',
    act: 5,
  },
];

export const TOTAL_SLIDES = SLIDES.length;

export function getSlideMeta(index: number): SlideMeta {
  return SLIDES[index - 1] ?? SLIDES[0];
}

/** The five acts of the mission, used by the Mission Control Hub timeline. */
export interface ActMeta {
  num: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  icon: string;
  slideRange: [number, number];
}

export const ACTS: ActMeta[] = [
  {
    num: 1,
    title: 'Meet STELLAR-1',
    subtitle: 'What a satellite is, and why we send them up',
    icon: '🛰️',
    slideRange: [1, 2],
  },
  {
    num: 2,
    title: 'Understand the Machine',
    subtitle: 'Orbits, components, and the bus/payload split',
    icon: '🔩',
    slideRange: [3, 5],
  },
  {
    num: 3,
    title: 'Build & Launch',
    subtitle: 'Where it is made, how it is tested, and getting to orbit',
    icon: '🚀',
    slideRange: [6, 8],
  },
  {
    num: 4,
    title: 'Operate & Retire',
    subtitle: 'Daily operations, ageing, and disposal',
    icon: '📡',
    slideRange: [9, 11],
  },
  {
    num: 5,
    title: 'Master the System',
    subtitle: 'Full life cycle recap and the engineering challenge',
    icon: '🏅',
    slideRange: [12, 13],
  },
];
