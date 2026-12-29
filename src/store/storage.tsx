import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AnsweredItem,
  ProficiencyLevel,
  ProgressState,
  QuizSessionConfig,
  SavedWritingDraft,
  YearLevel,
} from '../types';
import {
  applyCompletedSession,
  createInitialProgress,
  getTodayKey,
  saveWritingDraftToState,
} from './progress';

const STORAGE_KEY = 'rooprep_progress_v1';

interface ProgressContextValue {
  state: ProgressState;
  loaded: boolean;
  setYear: (year: YearLevel) => void;
  setStudentName: (name: string) => void;
  setDailyGoal: (goal: number) => void;
  toggleHaptics: () => void;
  completeSession: (
    config: QuizSessionConfig,
    items: AnsweredItem[]
  ) => { xpEarned: number; newlyUnlocked: string[]; proficiency: ProficiencyLevel };
  saveDraft: (draft: SavedWritingDraft) => { xpEarned: number; newlyUnlocked: string[] };
  resetAllProgress: () => void;
  completeOnboarding: (year: YearLevel, name: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(createInitialProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ProgressState>;
          const base = createInitialProgress();
          const merged: ProgressState = {
            ...base,
            ...parsed,
            domainStats: {
              3: { ...base.domainStats[3], ...(parsed.domainStats?.[3] ?? {}) },
              5: { ...base.domainStats[5], ...(parsed.domainStats?.[5] ?? {}) },
              7: { ...base.domainStats[7], ...(parsed.domainStats?.[7] ?? {}) },
              9: { ...base.domainStats[9], ...(parsed.domainStats?.[9] ?? {}) },
            },
          };
          if (merged.todayKey !== getTodayKey()) {
            merged.todayKey = getTodayKey();
            merged.todayCount = 0;
          }
          setState(merged);
        }
      } catch {
        // start fresh if storage unreadable
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setState(next);
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  const setYear = useCallback(
    (year: YearLevel) => {
      persist({ ...state, year });
    },
    [state, persist]
  );

  const setStudentName = useCallback(
    (studentName: string) => {
      persist({ ...state, studentName: studentName.trim().slice(0, 24) });
    },
    [state, persist]
  );

  const setDailyGoal = useCallback(
    (dailyGoal: number) => {
      persist({ ...state, dailyGoal });
    },
    [state, persist]
  );

  const toggleHaptics = useCallback(() => {
    persist({ ...state, hapticsEnabled: !state.hapticsEnabled });
  }, [state, persist]);

  const completeSession = useCallback(
    (config: QuizSessionConfig, items: AnsweredItem[]) => {
      const result = applyCompletedSession(state, config, items);
      persist(result.nextState);
      return {
        xpEarned: result.xpEarned,
        newlyUnlocked: result.newlyUnlocked,
        proficiency: result.proficiency,
      };
    },
    [state, persist]
  );

  const saveDraft = useCallback(
    (draft: SavedWritingDraft) => {
      const result = saveWritingDraftToState(state, draft);
      persist(result.nextState);
      return { xpEarned: result.xpEarned, newlyUnlocked: result.newlyUnlocked };
    },
    [state, persist]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialProgress();
    persist(fresh);
  }, [persist]);

  const completeOnboarding = useCallback(
    (year: YearLevel, name: string) => {
      persist({
        ...state,
        year,
        studentName: name.trim().slice(0, 24),
        onboardingComplete: true,
      });
    },
    [state, persist]
  );

  return (
    <ProgressContext.Provider
      value={{
        state,
        loaded,
        setYear,
        setStudentName,
        setDailyGoal,
        toggleHaptics,
        completeSession,
        saveDraft,
        resetAllProgress,
        completeOnboarding,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
