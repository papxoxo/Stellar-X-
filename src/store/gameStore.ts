import { create } from 'zustand';

export type GamePhase =
  | 'landing'
  | 'mission-library'
  | 'module-overview'
  | 'introduction'
  | 'quiz'
  | 'truth-or-bluff'
  | 'mission-accomplished';

export interface GameState {
  // Navigation
  phase: GamePhase;
  setPhase: (phase: GamePhase) => void;

  // Player Stats — all start at 0 for mission
  xp: number;
  coins: number;
  stars: number;
  streak: number;
  accuracy: number;
  missionXP: number; // XP earned only in this mission (starts at 0)

  // Mission Progress
  currentQuizIndex: number;
  currentTruthBluffIndex: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalAnswered: number;
  answeredQuestions: Record<number, { selectedIndex: number; correct: boolean; attempts: number }>;
  answeredTruthBluff: Record<number, { selected: 'truth' | 'bluff'; correct: boolean }>;
  startTime: number | null;
  endTime: number | null;

  // UI State
  showVisualization: boolean;
  visualizationKey: string | null;
  showAIRAMessage: boolean;
  airaMessage: string;
  airaMode: 'idle' | 'greeting' | 'hint' | 'celebrate' | 'explain' | 'encourage' | 'wave';
  showConfetti: boolean;
  showXpPopup: boolean;
  xpGained: number;
  milestoneXP: number; // tracks last milestone for "Level Up"
  showMilestone: boolean;
  missionLogOpen: boolean;
  badges: string[];

  // Actions
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  recordAnswer: (qIndex: number, selectedIndex: number, correct: boolean, attempts: number) => void;
  recordTruthBluff: (qIndex: number, selected: 'truth' | 'bluff', correct: boolean) => void;
  setQuizIndex: (index: number) => void;
  setTruthBluffIndex: (index: number) => void;
  nextQuizQuestion: () => void;
  nextTruthBluff: () => void;
  prevQuizQuestion: () => void;
  prevTruthBluff: () => void;
  setVisualization: (key: string | null) => void;
  setAIRAMessage: (msg: string, mode?: GameState['airaMode']) => void;
  hideAIRA: () => void;
  triggerConfetti: () => void;
  unlockBadge: (badge: string) => void;
  startMission: () => void;
  completeMission: () => void;
  resetMission: () => void;
  toggleMissionLog: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  phase: 'landing',
  setPhase: (phase) => set({ phase }),

  // Base profile stats (shown in HUD/dashboard only for cosmetics)
  xp: 0, // mission XP always starts at 0
  coins: 0,
  stars: 0,
  streak: 0,
  accuracy: 100,
  missionXP: 0,

  currentQuizIndex: 0,
  currentTruthBluffIndex: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  totalAnswered: 0,
  answeredQuestions: {},
  answeredTruthBluff: {},
  startTime: null,
  endTime: null,

  showVisualization: false,
  visualizationKey: null,
  showAIRAMessage: false,
  airaMessage: '',
  airaMode: 'idle',
  showConfetti: false,
  showXpPopup: false,
  xpGained: 0,
  milestoneXP: 0,
  showMilestone: false,
  missionLogOpen: false,
  badges: [],

  addXP: (amount) => set((s) => {
    const newXP = s.xp + amount;
    const newMissionXP = s.missionXP + amount;
    const milestone = Math.floor(newMissionXP / 100) > Math.floor(s.missionXP / 100);
    return {
      xp: newXP,
      missionXP: newMissionXP,
      xpGained: amount,
      showXpPopup: true,
      showMilestone: milestone,
      milestoneXP: milestone ? Math.floor(newMissionXP / 100) * 100 : s.milestoneXP,
    };
  }),

  addCoins: (amount) => set((s) => ({ coins: s.coins + amount })),

  incrementStreak: () => set((s) => ({ streak: s.streak + 1 })),
  resetStreak: () => set({ streak: 0 }),

  recordAnswer: (qIndex, selectedIndex, correct, attempts) => set((s) => {
    const existing = s.answeredQuestions[qIndex];
    if (existing) return {}; // don't re-record
    const correct2 = s.correctAnswers + (correct ? 1 : 0);
    const wrong2 = s.wrongAnswers + (correct ? 0 : 1);
    const total = correct2 + wrong2;
    return {
      answeredQuestions: { ...s.answeredQuestions, [qIndex]: { selectedIndex, correct, attempts } },
      correctAnswers: correct2,
      wrongAnswers: wrong2,
      totalAnswered: total,
      accuracy: total > 0 ? Math.round((correct2 / total) * 100) : 100,
    };
  }),

  recordTruthBluff: (qIndex, selected, correct) => set((s) => {
    if (s.answeredTruthBluff[qIndex]) return {};
    const correct2 = s.correctAnswers + (correct ? 1 : 0);
    const wrong2 = s.wrongAnswers + (correct ? 0 : 1);
    const total = correct2 + wrong2;
    return {
      answeredTruthBluff: { ...s.answeredTruthBluff, [qIndex]: { selected, correct } },
      correctAnswers: correct2,
      wrongAnswers: wrong2,
      totalAnswered: total,
      accuracy: total > 0 ? Math.round((correct2 / total) * 100) : 100,
    };
  }),

  setQuizIndex: (index) => set({ currentQuizIndex: index }),
  setTruthBluffIndex: (index) => set({ currentTruthBluffIndex: index }),

  nextQuizQuestion: () => set((s) => ({ currentQuizIndex: s.currentQuizIndex + 1 })),
  nextTruthBluff: () => set((s) => ({ currentTruthBluffIndex: s.currentTruthBluffIndex + 1 })),
  prevQuizQuestion: () => set((s) => ({ currentQuizIndex: Math.max(0, s.currentQuizIndex - 1) })),
  prevTruthBluff: () => set((s) => ({ currentTruthBluffIndex: Math.max(0, s.currentTruthBluffIndex - 1) })),

  setVisualization: (key) => set({ visualizationKey: key, showVisualization: key !== null }),

  setAIRAMessage: (msg, mode = 'idle') => set({
    airaMessage: msg,
    airaMode: mode,
    showAIRAMessage: true,
  }),

  hideAIRA: () => set({ showAIRAMessage: false }),

  triggerConfetti: () => {
    set({ showConfetti: true });
    setTimeout(() => set({ showConfetti: false }), 4500);
  },

  unlockBadge: (badge) => set((s) => ({
    badges: s.badges.includes(badge) ? s.badges : [...s.badges, badge],
  })),

  startMission: () => set({
    currentQuizIndex: 0,
    currentTruthBluffIndex: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalAnswered: 0,
    xp: 0,
    missionXP: 0,
    coins: 0,
    stars: 0,
    streak: 0,
    accuracy: 100,
    answeredQuestions: {},
    answeredTruthBluff: {},
    badges: [],
    startTime: Date.now(),
    endTime: null,
    showConfetti: false,
    showXpPopup: false,
    showMilestone: false,
  }),

  completeMission: () => set({ endTime: Date.now() }),

  resetMission: () => set({
    phase: 'module-overview',
    currentQuizIndex: 0,
    currentTruthBluffIndex: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalAnswered: 0,
    xp: 0,
    missionXP: 0,
    coins: 0,
    stars: 0,
    streak: 0,
    accuracy: 100,
    answeredQuestions: {},
    answeredTruthBluff: {},
    badges: [],
    startTime: null,
    endTime: null,
    showConfetti: false,
    showVisualization: false,
    showMilestone: false,
    missionLogOpen: false,
  }),

  toggleMissionLog: () => set((s) => ({ missionLogOpen: !s.missionLogOpen })),
}));
