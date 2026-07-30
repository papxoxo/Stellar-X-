import { create } from 'zustand';

export type GamePhase =
  | 'landing'
  | 'mission-library'
  | 'module-overview'
  | 'introduction'
  | 'quiz'
  | 'truth-or-bluff'
  | 'mission-accomplished';

const STORAGE_KEY = 'stellar_voyage_progress_v1';

interface SavedState {
  phase: GamePhase;
  lastActivePhase?: GamePhase;
  currentQuizIndex: number;
  currentTruthBluffIndex: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalAnswered: number;
  answeredQuestions: Record<number, { selectedIndex: number; correct: boolean; attempts: number }>;
  answeredTruthBluff: Record<number, { selected: 'truth' | 'bluff'; correct: boolean }>;
  xp: number;
  missionXP: number;
  coins: number;
  stars: number;
  streak: number;
  accuracy: number;
  startTime: number | null;
  endTime: number | null;
  lastSavedTime: number | null;
}

const loadSavedState = (): Partial<GameState> | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: SavedState = JSON.parse(raw);
    return parsed;
  } catch (e) {
    console.warn('Failed to load saved mission progress from localStorage:', e);
    return null;
  }
};

const saveProgress = (state: GameState) => {
  try {
    const toSave: SavedState = {
      phase: state.phase,
      lastActivePhase: state.lastActivePhase,
      currentQuizIndex: state.currentQuizIndex,
      currentTruthBluffIndex: state.currentTruthBluffIndex,
      correctAnswers: state.correctAnswers,
      wrongAnswers: state.wrongAnswers,
      totalAnswered: state.totalAnswered,
      answeredQuestions: state.answeredQuestions,
      answeredTruthBluff: state.answeredTruthBluff,
      xp: state.xp,
      missionXP: state.missionXP,
      coins: state.coins,
      stars: state.stars,
      streak: state.streak,
      accuracy: state.accuracy,
      startTime: state.startTime,
      endTime: state.endTime,
      lastSavedTime: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('Failed to save mission progress to localStorage:', e);
  }
};

export interface GameState {
  // Navigation
  phase: GamePhase;
  lastActivePhase: GamePhase;
  setPhase: (phase: GamePhase) => void;

  // Player Stats
  xp: number;
  coins: number;
  stars: number;
  streak: number;
  accuracy: number; // -1 means "Not enough data" (0 questions answered)
  missionXP: number;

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
  lastSavedTime: number | null;

  // UI State
  showVisualization: boolean;
  visualizationKey: string | null;
  showAIRAMessage: boolean;
  airaMessage: string;
  airaMode: 'idle' | 'greeting' | 'hint' | 'celebrate' | 'explain' | 'encourage' | 'wave';
  showConfetti: boolean;
  showXpPopup: boolean;
  xpGained: number;
  milestoneXP: number;
  showMilestone: boolean;
  missionLogOpen: boolean;
  badges: string[];

  // Computed & LMS Helpers
  getProgressPercent: () => number;
  getCompletedModulesCount: () => number;
  getLastActivityName: () => string;
  getResumeButtonLabel: () => string;
  getFormattedLastSaved: () => string;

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
  resumeMission: () => void;
  completeMission: () => void;
  resetMission: () => void;
  toggleMissionLog: () => void;
}

const saved = loadSavedState();
const initialTotalAnswered = saved?.totalAnswered ?? (
  Object.keys(saved?.answeredQuestions || {}).length + Object.keys(saved?.answeredTruthBluff || {}).length
);
const initialAccuracy = saved?.accuracy !== undefined
  ? saved.accuracy
  : (initialTotalAnswered > 0 ? Math.round(((saved?.correctAnswers ?? 0) / initialTotalAnswered) * 100) : -1);

export const useGameStore = create<GameState>((set, get) => ({
  phase: saved?.phase || 'landing',
  lastActivePhase: saved?.lastActivePhase || 'introduction',
  setPhase: (phase) => {
    // Only learning sub-phases update lastActivePhase!
    const isLearningSubPhase = phase === 'introduction' || phase === 'quiz' || phase === 'truth-or-bluff' || phase === 'mission-accomplished';
    set((s) => ({
      phase,
      lastActivePhase: isLearningSubPhase ? phase : s.lastActivePhase,
      lastSavedTime: Date.now(),
    }));
    saveProgress(get());
  },

  xp: saved?.xp ?? 0,
  coins: saved?.coins ?? 0,
  stars: saved?.stars ?? 0,
  streak: saved?.streak ?? 0,
  accuracy: initialAccuracy,
  missionXP: saved?.missionXP ?? 0,

  currentQuizIndex: saved?.currentQuizIndex ?? 0,
  currentTruthBluffIndex: saved?.currentTruthBluffIndex ?? 0,
  correctAnswers: saved?.correctAnswers ?? 0,
  wrongAnswers: saved?.wrongAnswers ?? 0,
  totalAnswered: initialTotalAnswered,
  answeredQuestions: saved?.answeredQuestions ?? {},
  answeredTruthBluff: saved?.answeredTruthBluff ?? {},
  startTime: saved?.startTime ?? null,
  endTime: saved?.endTime ?? null,
  lastSavedTime: saved?.lastSavedTime ?? Date.now(),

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

  getProgressPercent: () => {
    const s = get();
    const quizAnsweredCount = Object.keys(s.answeredQuestions).length;
    const tbAnsweredCount = Object.keys(s.answeredTruthBluff).length;
    const totalAnswered = quizAnsweredCount + tbAnsweredCount;
    return Math.min(100, Math.round((totalAnswered / 16) * 100));
  },

  getCompletedModulesCount: () => {
    const s = get();
    const quizAnsweredCount = Object.keys(s.answeredQuestions).length;
    const tbAnsweredCount = Object.keys(s.answeredTruthBluff).length;
    return quizAnsweredCount + tbAnsweredCount;
  },

  getLastActivityName: () => {
    const s = get();
    if (s.lastActivePhase === 'truth-or-bluff') {
      return `Truth or Bluff • Question ${s.currentTruthBluffIndex + 1} of 9`;
    }
    if (s.lastActivePhase === 'quiz') {
      return `Quiz • Question ${s.currentQuizIndex + 1} of 7`;
    }
    if (s.lastActivePhase === 'introduction') {
      return 'Introduction';
    }
    if (s.getProgressPercent() === 100) {
      return 'Mission Complete';
    }
    return 'Introduction';
  },

  getResumeButtonLabel: () => {
    const s = get();
    const progress = s.getProgressPercent();
    if (progress === 100) return 'Review Mission ✅';
    if (s.lastActivePhase === 'truth-or-bluff') return 'Continue Truth or Bluff ▶';
    if (s.lastActivePhase === 'quiz') return 'Continue Quiz ▶';
    if (s.lastActivePhase === 'introduction' || progress > 0) return 'Resume Learning ▶';
    return 'Begin Mission 🚀';
  },

  getFormattedLastSaved: () => {
    const s = get();
    if (!s.lastSavedTime) return 'Just now';
    const diffMs = Date.now() - s.lastSavedTime;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins === 1) return '1 min ago';
    return `${diffMins} min ago`;
  },

  addXP: (amount) => {
    set((s) => {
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
        lastSavedTime: Date.now(),
      };
    });
    saveProgress(get());
  },

  addCoins: (amount) => {
    set((s) => ({ coins: s.coins + amount, lastSavedTime: Date.now() }));
    saveProgress(get());
  },

  incrementStreak: () => {
    set((s) => ({ streak: s.streak + 1, lastSavedTime: Date.now() }));
    saveProgress(get());
  },
  
  resetStreak: () => {
    set({ streak: 0, lastSavedTime: Date.now() });
    saveProgress(get());
  },

  recordAnswer: (qIndex, selectedIndex, correct, attempts) => {
    set((s) => {
      if (s.answeredQuestions[qIndex]) return {};
      const correct2 = s.correctAnswers + (correct ? 1 : 0);
      const wrong2 = s.wrongAnswers + (correct ? 0 : 1);
      const total = correct2 + wrong2;
      const accuracy = total > 0 ? Math.round((correct2 / total) * 100) : -1;
      return {
        answeredQuestions: { ...s.answeredQuestions, [qIndex]: { selectedIndex, correct, attempts } },
        correctAnswers: correct2,
        wrongAnswers: wrong2,
        totalAnswered: total,
        accuracy,
        lastActivePhase: 'quiz',
        lastSavedTime: Date.now(),
      };
    });
    saveProgress(get());
  },

  recordTruthBluff: (qIndex, selected, correct) => {
    set((s) => {
      if (s.answeredTruthBluff[qIndex]) return {};
      const correct2 = s.correctAnswers + (correct ? 1 : 0);
      const wrong2 = s.wrongAnswers + (correct ? 0 : 1);
      const total = correct2 + wrong2;
      const accuracy = total > 0 ? Math.round((correct2 / total) * 100) : -1;
      return {
        answeredTruthBluff: { ...s.answeredTruthBluff, [qIndex]: { selected, correct } },
        correctAnswers: correct2,
        wrongAnswers: wrong2,
        totalAnswered: total,
        accuracy,
        lastActivePhase: 'truth-or-bluff',
        lastSavedTime: Date.now(),
      };
    });
    saveProgress(get());
  },

  setQuizIndex: (index) => {
    set({ currentQuizIndex: index, lastActivePhase: 'quiz', lastSavedTime: Date.now() });
    saveProgress(get());
  },
  
  setTruthBluffIndex: (index) => {
    set({ currentTruthBluffIndex: index, lastActivePhase: 'truth-or-bluff', lastSavedTime: Date.now() });
    saveProgress(get());
  },

  nextQuizQuestion: () => {
    set((s) => ({ currentQuizIndex: s.currentQuizIndex + 1, lastActivePhase: 'quiz', lastSavedTime: Date.now() }));
    saveProgress(get());
  },

  nextTruthBluff: () => {
    set((s) => ({ currentTruthBluffIndex: s.currentTruthBluffIndex + 1, lastActivePhase: 'truth-or-bluff', lastSavedTime: Date.now() }));
    saveProgress(get());
  },

  prevQuizQuestion: () => {
    set((s) => ({ currentQuizIndex: Math.max(0, s.currentQuizIndex - 1), lastActivePhase: 'quiz', lastSavedTime: Date.now() }));
    saveProgress(get());
  },

  prevTruthBluff: () => {
    set((s) => ({ currentTruthBluffIndex: Math.max(0, s.currentTruthBluffIndex - 1), lastActivePhase: 'truth-or-bluff', lastSavedTime: Date.now() }));
    saveProgress(get());
  },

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

  unlockBadge: (badge) => {
    set((s) => ({
      badges: s.badges.includes(badge) ? s.badges : [...s.badges, badge],
      lastSavedTime: Date.now(),
    }));
    saveProgress(get());
  },

  startMission: () => {
    const newState = {
      phase: 'introduction' as GamePhase,
      lastActivePhase: 'introduction' as GamePhase,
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
      accuracy: -1, // -1 means "Not enough data"
      answeredQuestions: {},
      answeredTruthBluff: {},
      badges: [],
      startTime: Date.now(),
      endTime: null,
      lastSavedTime: Date.now(),
      showConfetti: false,
      showXpPopup: false,
      showMilestone: false,
    };
    set(newState);
    saveProgress(get());
  },

  resumeMission: () => {
    const s = get();
    let targetPhase: GamePhase = 'introduction';

    if (s.lastActivePhase === 'quiz' || s.lastActivePhase === 'truth-or-bluff' || s.lastActivePhase === 'introduction' || s.lastActivePhase === 'mission-accomplished') {
      targetPhase = s.lastActivePhase;
    } else if (Object.keys(s.answeredTruthBluff).length > 0) {
      targetPhase = 'truth-or-bluff';
    } else if (Object.keys(s.answeredQuestions).length > 0) {
      targetPhase = 'quiz';
    }

    set({ phase: targetPhase, lastSavedTime: Date.now() });
    saveProgress(get());
  },

  completeMission: () => {
    set({ endTime: Date.now(), lastActivePhase: 'mission-accomplished', lastSavedTime: Date.now() });
    saveProgress(get());
  },

  resetMission: () => {
    const newState = {
      phase: 'module-overview' as GamePhase,
      lastActivePhase: 'introduction' as GamePhase,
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
      accuracy: -1,
      answeredQuestions: {},
      answeredTruthBluff: {},
      badges: [],
      startTime: null,
      endTime: null,
      lastSavedTime: null,
      showConfetti: false,
      showVisualization: false,
      showMilestone: false,
      missionLogOpen: false,
    };
    set(newState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear storage:', e);
    }
  },

  toggleMissionLog: () => set((s) => ({ missionLogOpen: !s.missionLogOpen })),
}));
