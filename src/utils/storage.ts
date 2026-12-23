import { DifficultyLevel, GameMode } from '../data/slangData';

const STORAGE_KEY = 'kamus-dua-generasi:v1';

export interface PlayerProfile {
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
}

export type TimerOption = 10 | 15 | 0;

export interface PersistedState {
  soundEnabled: boolean;
  bgmEnabled: boolean;
  hapticsEnabled: boolean;
  timerSeconds: TimerOption;
  difficulty: DifficultyLevel;
  profiles: Partial<Record<GameMode, PlayerProfile>>;
  highScore: number;
  totalMatches: number;
  learnedWordIds: number[];
}

const DEFAULT_PROFILES: Record<GameMode, PlayerProfile> = {
  'genz-vs-milenial': {
    p1Name: 'Bima',
    p2Name: 'Mama',
    p1Avatar: 'cap',
    p2Avatar: 'glasses',
  },
  'anak-muda-versus': {
    p1Name: 'Raka',
    p2Name: 'Dinda',
    p1Avatar: 'headphones',
    p2Avatar: 'sunglasses',
  },
};

const DEFAULT_STATE: PersistedState = {
  soundEnabled: true,
  bgmEnabled: true,
  hapticsEnabled: true,
  timerSeconds: 10,
  difficulty: 'normal',
  profiles: {},
  highScore: 0,
  totalMatches: 0,
  learnedWordIds: [],
};

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const timerSeconds: TimerOption =
      parsed.timerSeconds === 10 || parsed.timerSeconds === 15 || parsed.timerSeconds === 0
        ? parsed.timerSeconds
        : 10;
    const difficulty: DifficultyLevel =
      parsed.difficulty === 'hard' || parsed.difficulty === 'normal'
        ? parsed.difficulty
        : 'normal';
    return {
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      bgmEnabled: typeof parsed.bgmEnabled === 'boolean' ? parsed.bgmEnabled : true,
      hapticsEnabled: typeof parsed.hapticsEnabled === 'boolean' ? parsed.hapticsEnabled : true,
      timerSeconds,
      difficulty,
      profiles: parsed.profiles && typeof parsed.profiles === 'object' ? parsed.profiles : {},
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      totalMatches: typeof parsed.totalMatches === 'number' ? parsed.totalMatches : 0,
      learnedWordIds: Array.isArray(parsed.learnedWordIds)
        ? parsed.learnedWordIds.filter((id): id is number => typeof id === 'number')
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function savePersistedState(state: PersistedState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getProfileForMode(state: PersistedState, mode: GameMode): PlayerProfile {
  return state.profiles[mode] ?? DEFAULT_PROFILES[mode];
}

export function saveSoundPreference(soundEnabled: boolean): PersistedState {
  const next = { ...loadPersistedState(), soundEnabled };
  savePersistedState(next);
  return next;
}

export function saveBgmPreference(bgmEnabled: boolean): PersistedState {
  const next = { ...loadPersistedState(), bgmEnabled };
  savePersistedState(next);
  return next;
}

export function saveHapticsPreference(hapticsEnabled: boolean): PersistedState {
  const next = { ...loadPersistedState(), hapticsEnabled };
  savePersistedState(next);
  return next;
}

export function saveTimerPreference(timerSeconds: TimerOption): PersistedState {
  const next = { ...loadPersistedState(), timerSeconds };
  savePersistedState(next);
  return next;
}

export function saveDifficultyPreference(difficulty: DifficultyLevel): PersistedState {
  const next = { ...loadPersistedState(), difficulty };
  savePersistedState(next);
  return next;
}

export function saveProfileForMode(mode: GameMode, profile: PlayerProfile): PersistedState {
  const current = loadPersistedState();
  const next: PersistedState = {
    ...current,
    profiles: {
      ...current.profiles,
      [mode]: profile,
    },
  };
  savePersistedState(next);
  return next;
}

export function markWordLearned(wordId: number): PersistedState {
  const current = loadPersistedState();
  if (current.learnedWordIds.includes(wordId)) return current;
  const next: PersistedState = {
    ...current,
    learnedWordIds: [...current.learnedWordIds, wordId],
  };
  savePersistedState(next);
  return next;
}

export function recordMatchResult(p1Score: number, p2Score: number): PersistedState {
  const current = loadPersistedState();
  const bestInMatch = Math.max(p1Score, p2Score);
  const next: PersistedState = {
    ...current,
    highScore: Math.max(current.highScore, bestInMatch),
    totalMatches: current.totalMatches + 1,
  };
  savePersistedState(next);
  return next;
}
