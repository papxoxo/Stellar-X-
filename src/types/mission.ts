import type React from 'react';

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
  | 'red-giant'
  | 'default';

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
  | 'olympus-mons'
  | string;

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

export interface MissionSection {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
}

export interface IntroScene {
  id: number;
  title: string;
  subtitle: string;
  content: string;
  icon: string;
  bg: BackgroundTheme;
  objectives?: string[];
  isAIRA?: boolean;
  instructions?: Array<{ icon: string; text: string }>;
}

export interface MissionConfig {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  difficulty: string;
  totalXP: number;
  badge: string;
  planetUnlocked: string;
  icon: string;
  color: string;
  isUnlocked: boolean;
  nextMissionId?: string;
  sections: MissionSection[];
}

export interface MissionPackage {
  config: MissionConfig;
  introduction: IntroScene[];
  quizzes: QuizQuestion[];
  truthOrBluff: TruthBluffQuestion[];
  EntryComponent?: React.ComponentType<any>;
}
