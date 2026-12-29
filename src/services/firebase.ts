import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  deleteUser,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  onSnapshot,
  query,
  setDoc,
  deleteDoc,
  where,
  Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { ProgressState, SavedWritingDraft } from '../types';
import { Platform } from 'react-native';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const u = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid,
      email: u?.email,
      emailVerified: u?.emailVerified,
      isAnonymous: u?.isAnonymous,
      tenantId: u?.tenantId,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface SignInResult {
  ok: boolean;
  user?: User;
  needsExternalBrowser?: boolean;
  errorMessage?: string;
}

/**
 * Initiates Google Sign-In via popup (web).
 * Guards against 127.0.0.1 (Firebase Auth authorizes localhost) and
 * surfaces a clean fallback link when running inside embedded iframes.
 */
export async function signInWithGoogle(): Promise<SignInResult> {
  if (Platform.OS !== 'web') {
    return {
      ok: false,
      errorMessage: 'Google Sign-In sync is currently available on the web version.',
    };
  }

  try {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return { ok: false, needsExternalBrowser: true };
    }
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return { ok: true, user: cred.user };
  } catch (err: any) {
    const code = err?.code ?? '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain'
    ) {
      return {
        ok: false,
        needsExternalBrowser: true,
        errorMessage:
          code === 'auth/popup-closed-by-user'
            ? 'Sign-in window closed before completing.'
            : 'Open WattleLearn in a browser tab to complete Google Sign-In.',
      };
    }
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : 'Unable to sign in right now.',
    };
  }
}

function mapAuthError(err: any): string {
  const code = err?.code ?? '';
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address doesn’t look valid.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please check and try again.';
    case 'auth/email-already-in-use':
      return 'An account already exists for that email. Try Sign In instead.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a minute and try again.';
    case 'auth/network-request-failed':
      return 'No internet connection right now. Your progress stays saved offline.';
    case 'auth/requires-recent-login':
      return 'For security, please sign out and sign back in before deleting your account.';
    default:
      return err instanceof Error ? err.message : 'Unable to complete request right now.';
  }
}

export async function signInEmailAccount(
  email: string,
  password: string
): Promise<SignInResult> {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return { ok: true, user: cred.user };
  } catch (err: any) {
    return { ok: false, errorMessage: mapAuthError(err) };
  }
}

export async function signUpEmailAccount(
  email: string,
  password: string
): Promise<SignInResult> {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    return { ok: true, user: cred.user };
  } catch (err: any) {
    return { ok: false, errorMessage: mapAuthError(err) };
  }
}

export async function sendParentPasswordReset(email: string): Promise<SignInResult> {
  try {
    await sendPasswordResetEmail(auth, email.trim());
    return { ok: true };
  } catch (err: any) {
    return { ok: false, errorMessage: mapAuthError(err) };
  }
}

export async function deleteParentAccount(user: User): Promise<SignInResult> {
  try {
    await clearCloudData(user);
    await deleteUser(user);
    return { ok: true };
  } catch (err: any) {
    return { ok: false, errorMessage: mapAuthError(err) };
  }
}

export async function signOutAccount(): Promise<void> {
  await firebaseSignOut(auth);
}

export function subscribeAuth(cb: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, cb);
}

export async function saveLearnerProfileToCloud(
  user: User,
  state: ProgressState
): Promise<void> {
  const path = `learners/${user.uid}`;
  const payload = {
    ownerId: user.uid,
    year: state.year,
    studentName: (state.studentName || '').slice(0, 40),
    xp: Math.max(0, Math.floor(state.xp)),
    dailyGoal: state.dailyGoal,
    todayKey: state.todayKey,
    todayCount: Math.max(0, Math.floor(state.todayCount)),
    streak: Math.max(0, Math.floor(state.streak)),
    lastStreakDate: state.lastStreakDate ?? '',
    domainStats: state.domainStats,
    mistakeIds: state.mistakeIds.slice(0, 200),
    masteredIds: state.masteredIds.slice(0, 300),
    earnedBadgeIds: state.earnedBadgeIds.slice(0, 50),
    recentSessions: state.recentSessions.slice(0, 20),
    mockCompletedCount: Math.max(0, Math.floor(state.mockCompletedCount)),
    perfectQuizCount: Math.max(0, Math.floor(state.perfectQuizCount)),
    soundEnabled: Boolean(state.soundEnabled),
    hapticsEnabled: Boolean(state.hapticsEnabled),
    onboardingComplete: Boolean(state.onboardingComplete),
    updatedAt: new Date().toISOString(),
  };

  try {
    await setDoc(doc(db, 'learners', user.uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveWritingDraftToCloud(
  user: User,
  draft: SavedWritingDraft
): Promise<void> {
  const docId = `${user.uid}_${draft.id}`.slice(0, 120);
  const path = `writingDrafts/${docId}`;
  const payload = {
    ownerId: user.uid,
    draftId: draft.id.slice(0, 120),
    promptId: draft.promptId.slice(0, 64),
    year: draft.year,
    genre: draft.genre,
    title: draft.title.slice(0, 160),
    planText: draft.planText.slice(0, 6000),
    draftText: draft.draftText.slice(0, 20000),
    wordCount: Math.max(0, Math.floor(draft.wordCount)),
    selfScores: draft.selfScores,
    totalScore: Math.max(0, Math.floor(draft.totalScore)),
    maxPossible: draft.maxPossible,
    updatedAt: draft.updatedAt || new Date().toISOString(),
  };

  try {
    await setDoc(doc(db, 'writingDrafts', docId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function loadCloudProgress(user: User): Promise<{
  profile: Partial<ProgressState> | null;
  drafts: SavedWritingDraft[];
}> {
  const profilePath = `learners/${user.uid}`;
  let profile: Partial<ProgressState> | null = null;
  try {
    const snap = await getDoc(doc(db, 'learners', user.uid));
    if (snap.exists()) {
      const data = snap.data();
      profile = {
        year: data.year,
        studentName: data.studentName ?? '',
        xp: data.xp ?? 0,
        dailyGoal: data.dailyGoal ?? 10,
        todayKey: data.todayKey,
        todayCount: data.todayCount ?? 0,
        streak: data.streak ?? 0,
        lastStreakDate: data.lastStreakDate || null,
        domainStats: data.domainStats,
        mistakeIds: data.mistakeIds ?? [],
        masteredIds: data.masteredIds ?? [],
        earnedBadgeIds: data.earnedBadgeIds ?? [],
        recentSessions: data.recentSessions ?? [],
        mockCompletedCount: data.mockCompletedCount ?? 0,
        perfectQuizCount: data.perfectQuizCount ?? 0,
        soundEnabled: data.soundEnabled ?? true,
        hapticsEnabled: data.hapticsEnabled ?? true,
        onboardingComplete: data.onboardingComplete ?? true,
      };
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, profilePath);
  }

  let drafts: SavedWritingDraft[] = [];
  try {
    const q = query(collection(db, 'writingDrafts'), where('ownerId', '==', user.uid));
    const snaps = await getDocs(q);
    drafts = snaps.docs.map((d) => {
      const data = d.data();
      return {
        id: data.draftId,
        promptId: data.promptId,
        year: data.year,
        genre: data.genre,
        title: data.title,
        planText: data.planText ?? '',
        draftText: data.draftText ?? '',
        wordCount: data.wordCount ?? 0,
        selfScores: data.selfScores ?? {},
        totalScore: data.totalScore ?? 0,
        maxPossible: data.maxPossible ?? 48,
        updatedAt: data.updatedAt ?? new Date().toISOString(),
      };
    });
    drafts.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'writingDrafts');
  }

  return { profile, drafts };
}

export function subscribeLearnerProfile(
  user: User,
  onUpdate: (data: Partial<ProgressState>) => void
): Unsubscribe {
  const path = `learners/${user.uid}`;
  return onSnapshot(
    doc(db, 'learners', user.uid),
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      onUpdate({
        year: data.year,
        studentName: data.studentName ?? '',
        xp: data.xp ?? 0,
        dailyGoal: data.dailyGoal ?? 10,
        todayKey: data.todayKey,
        todayCount: data.todayCount ?? 0,
        streak: data.streak ?? 0,
        lastStreakDate: data.lastStreakDate || null,
        domainStats: data.domainStats,
        mistakeIds: data.mistakeIds ?? [],
        masteredIds: data.masteredIds ?? [],
        earnedBadgeIds: data.earnedBadgeIds ?? [],
        recentSessions: data.recentSessions ?? [],
        mockCompletedCount: data.mockCompletedCount ?? 0,
        perfectQuizCount: data.perfectQuizCount ?? 0,
        soundEnabled: data.soundEnabled ?? true,
        hapticsEnabled: data.hapticsEnabled ?? true,
        onboardingComplete: data.onboardingComplete ?? true,
      });
    },
    (err) => handleFirestoreError(err, OperationType.GET, path)
  );
}

export async function clearCloudData(user: User): Promise<void> {
  try {
    const q = query(collection(db, 'writingDrafts'), where('ownerId', '==', user.uid));
    const snaps = await getDocs(q);
    await Promise.all(snaps.docs.map((d) => deleteDoc(d.ref)));
    await deleteDoc(doc(db, 'learners', user.uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `learners/${user.uid}`);
  }
}
