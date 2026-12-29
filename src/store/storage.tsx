import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from 'firebase/auth';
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
import {
  clearCloudData,
  deleteParentAccount,
  loadCloudProgress,
  saveLearnerProfileToCloud,
  saveWritingDraftToCloud,
  sendParentPasswordReset,
  signInEmailAccount,
  signInWithGoogle,
  signOutAccount,
  signUpEmailAccount,
  subscribeAuth,
  subscribeLearnerProfile,
  SignInResult,
} from '../services/firebase';

const STORAGE_KEY = 'wattlelearn_progress_v1';

interface SyncStatus {
  user: User | null;
  syncing: boolean;
  lastSyncedAt: string | null;
  error: string | null;
  needsExternalBrowser: boolean;
}

interface ProgressContextValue {
  state: ProgressState;
  loaded: boolean;
  sync: SyncStatus;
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
  completeOnboarding: (year: YearLevel, name: string, dailyGoal?: number) => void;
  signIn: () => Promise<SignInResult>;
  signInEmail: (email: string, password: string) => Promise<SignInResult>;
  signUpEmail: (email: string, password: string) => Promise<SignInResult>;
  sendResetEmail: (email: string) => Promise<SignInResult>;
  deleteAccount: () => Promise<SignInResult>;
  signOut: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function mergeProgress(base: ProgressState, parsed: Partial<ProgressState>): ProgressState {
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
  return merged;
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(createInitialProgress);
  const [loaded, setLoaded] = useState(false);
  const [sync, setSync] = useState<SyncStatus>({
    user: null,
    syncing: false,
    lastSyncedAt: null,
    error: null,
    needsExternalBrowser: false,
  });

  const userRef = useRef<User | null>(null);
  const stateRef = useRef<ProgressState>(state);
  stateRef.current = state;

  // 1. Load local cache immediately so app works offline with zero wait
  useEffect(() => {
    (async () => {
      try {
        const raw =
          (await AsyncStorage.getItem(STORAGE_KEY)) ??
          (await AsyncStorage.getItem('rooprep_progress_v1'));
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ProgressState>;
          setState(mergeProgress(createInitialProgress(), parsed));
        }
      } catch {
        // start fresh
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // 2. Listen to Firebase Auth state & attach scoped Firestore listener only when signed in
  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    const unsubAuth = subscribeAuth(async (user) => {
      unsubProfile?.();
      unsubProfile = null;
      userRef.current = user;

      if (!user) {
        setSync({
          user: null,
          syncing: false,
          lastSyncedAt: null,
          error: null,
          needsExternalBrowser: false,
        });
        return;
      }

      setSync((s) => ({ ...s, user, syncing: true, error: null, needsExternalBrowser: false }));
      try {
        const cloud = await loadCloudProgress(user);
        const local = stateRef.current;

        if (cloud.profile) {
          // Prefer whichever has more XP (safe merge across devices)
          const useCloud = (cloud.profile.xp ?? 0) >= local.xp;
          const base = createInitialProgress();
          const chosen = useCloud
            ? mergeProgress(base, { ...cloud.profile, writingDrafts: cloud.drafts })
            : {
                ...local,
                writingDrafts:
                  cloud.drafts.length > local.writingDrafts.length
                    ? cloud.drafts
                    : local.writingDrafts,
              };
          setState(chosen);
          void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(chosen)).catch(() => {});
          if (!useCloud) {
            await saveLearnerProfileToCloud(user, chosen);
          }
        } else {
          // First time signing in — upload existing local progress!
          await saveLearnerProfileToCloud(user, local);
          for (const d of local.writingDrafts.slice(0, 10)) {
            await saveWritingDraftToCloud(user, d);
          }
        }

        unsubProfile = subscribeLearnerProfile(user, (remote) => {
          setState((curr) => {
            if ((remote.xp ?? 0) < curr.xp) return curr;
            const next = mergeProgress(curr, remote);
            void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
            return next;
          });
        });

        setSync((s) => ({
          ...s,
          user,
          syncing: false,
          lastSyncedAt: new Date().toISOString(),
          error: null,
        }));
      } catch (err) {
        setSync((s) => ({
          ...s,
          user,
          syncing: false,
          error: 'Could not sync right now. Changes remain saved on this device.',
        }));
      }
    });

    return () => {
      unsubProfile?.();
      unsubAuth();
    };
  }, []);

  const persist = useCallback((next: ProgressState, pushCloud = true) => {
    setState(next);
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
    const user = userRef.current;
    if (pushCloud && user) {
      setSync((s) => ({ ...s, syncing: true, error: null }));
      void saveLearnerProfileToCloud(user, next)
        .then(() =>
          setSync((s) => ({
            ...s,
            syncing: false,
            lastSyncedAt: new Date().toISOString(),
            error: null,
          }))
        )
        .catch(() =>
          setSync((s) => ({
            ...s,
            syncing: false,
            error: 'Saved locally — cloud sync will retry next save.',
          }))
        );
    }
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
      const user = userRef.current;
      if (user) {
        void saveWritingDraftToCloud(user, draft).catch(() => {});
      }
      return { xpEarned: result.xpEarned, newlyUnlocked: result.newlyUnlocked };
    },
    [state, persist]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialProgress();
    const user = userRef.current;
    if (user) {
      void clearCloudData(user).catch(() => {});
    }
    persist(fresh, false);
  }, [persist]);

  const completeOnboarding = useCallback(
    (year: YearLevel, name: string, dailyGoal?: number) => {
      persist({
        ...state,
        year,
        studentName: name.trim().slice(0, 24),
        dailyGoal: dailyGoal && dailyGoal > 0 ? dailyGoal : state.dailyGoal,
        onboardingComplete: true,
      });
    },
    [state, persist]
  );

  const signIn = useCallback(async () => {
    const res = await signInWithGoogle();
    if (!res.ok) {
      setSync((s) => ({
        ...s,
        error: res.errorMessage ?? null,
        needsExternalBrowser: Boolean(res.needsExternalBrowser),
      }));
    }
    return res;
  }, []);

  const signInEmail = useCallback(async (email: string, password: string) => {
    const res = await signInEmailAccount(email, password);
    if (!res.ok) {
      setSync((s) => ({ ...s, error: res.errorMessage ?? null }));
    } else {
      setSync((s) => ({ ...s, error: null }));
    }
    return res;
  }, []);

  const signUpEmail = useCallback(async (email: string, password: string) => {
    const res = await signUpEmailAccount(email, password);
    if (!res.ok) {
      setSync((s) => ({ ...s, error: res.errorMessage ?? null }));
    } else {
      setSync((s) => ({ ...s, error: null }));
    }
    return res;
  }, []);

  const sendResetEmail = useCallback(async (email: string) => {
    return sendParentPasswordReset(email);
  }, []);

  const deleteAccount = useCallback(async (): Promise<SignInResult> => {
    const user = userRef.current;
    if (!user) {
      return { ok: false, errorMessage: 'No signed-in account found.' };
    }
    const res = await deleteParentAccount(user);
    if (res.ok) {
      userRef.current = null;
      persist(createInitialProgress(), false);
    }
    return res;
  }, [persist]);

  const signOut = useCallback(async () => {
    await signOutAccount();
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        state,
        loaded,
        sync,
        setYear,
        setStudentName,
        setDailyGoal,
        toggleHaptics,
        completeSession,
        saveDraft,
        resetAllProgress,
        completeOnboarding,
        signIn,
        signInEmail,
        signUpEmail,
        sendResetEmail,
        deleteAccount,
        signOut,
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
