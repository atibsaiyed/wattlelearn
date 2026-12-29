import React, { useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Cloud, CloudOff, LogOut, Mail, Trash2 } from 'lucide-react-native';
import { useProgress } from '../store/storage';
import { colors, fonts, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from './TactileButton';

interface ParentAuthCardProps {
  compact?: boolean;
  onAuthenticated?: () => void;
}

/**
 * Kid-safe optional Parent Account card (always shown behind a Parental Gate).
 * Supports Email + Password across Android, iOS, and Web, plus Google Sign-In on Web,
 * and explicit Delete Account & Data (Apple 5.1.1(v) & Play Data Safety compliant).
 */
export const ParentAuthCard: React.FC<ParentAuthCardProps> = ({
  compact = false,
  onAuthenticated,
}) => {
  const { sync, signIn, signInEmail, signUpEmail, sendResetEmail, signOut, deleteAccount } =
    useProgress();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = async () => {
    setLocalError(null);
    setInfoMsg(null);
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter a valid parent email address.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    setBusy(true);
    try {
      const res =
        mode === 'signin'
          ? await signInEmail(cleanEmail, password)
          : await createOrSignUp(cleanEmail, password);
      if (res.ok) {
        setPassword('');
        setInfoMsg(
          mode === 'signin'
            ? 'Signed in! Progress will sync across your devices.'
            : 'Parent account created! Progress is now backed up.'
        );
        onAuthenticated?.();
      } else {
        setLocalError(res.errorMessage ?? 'Could not complete sign-in. Please try again.');
      }
    } finally {
      setBusy(false);
    }
  };

  const createOrSignUp = (e: string, p: string) => signUpEmail(e, p);

  const handleResetPassword = async () => {
    setLocalError(null);
    setInfoMsg(null);
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Enter your email above first, then tap Forgot password.');
      return;
    }
    setBusy(true);
    try {
      const res = await sendResetEmail(cleanEmail);
      if (res.ok) {
        setInfoMsg(`Password reset email sent to ${cleanEmail}. Check your inbox (and spam folder).`);
      } else {
        setLocalError(res.errorMessage ?? 'Could not send reset email.');
      }
    } finally {
      setBusy(false);
    }
  };

  const runDeleteAccount = async () => {
    setLocalError(null);
    setInfoMsg(null);
    setBusy(true);
    try {
      const res = await deleteAccount();
      if (!res.ok) {
        setLocalError(res.errorMessage ?? 'Could not delete account right now.');
      } else {
        setConfirmDelete(false);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeletePress = () => {
    if (Platform.OS === 'web') {
      if (!confirmDelete) {
        setConfirmDelete(true);
        return;
      }
      void runDeleteAccount();
      return;
    }
    Alert.alert(
      'Delete parent account & data?',
      'This permanently deletes your cloud account, synced XP, badges, writing drafts, and local device progress. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete Forever', style: 'destructive', onPress: () => void runDeleteAccount() },
      ]
    );
  };

  if (sync.user) {
    return (
      <View style={[styles.card, compact && styles.cardCompact]}>
        <View style={styles.headRow}>
          <Cloud size={20} color={colors.teal} />
          <Text style={styles.cardTitle}>Family Account &amp; Cloud Sync</Text>
        </View>
        <Text style={styles.body}>
          Signed in as{' '}
          <Text style={{ fontFamily: fonts.bodyExtra }}>
            {sync.user.email ?? 'Parent Account'}
          </Text>
          . Your XP, streaks, badges, and writing drafts back up automatically across phone, tablet, and web.
        </Text>
        <Text style={styles.syncBadge}>
          {sync.syncing ? 'Syncing now…' : 'Up to date · Safe & private'}
        </Text>
        {localError ? <Text style={styles.errorText}>{localError}</Text> : null}
        <View style={styles.signedInActions}>
          <TactileButton
            label="Sign Out"
            size="sm"
            bg={colors.bgElevated}
            lipColor={colors.borderStrong}
            textColor={colors.ink}
            icon={<LogOut size={15} color={colors.ink} />}
            onPress={() => void signOut()}
          />
          <Pressable
            accessibilityRole="button"
            disabled={busy}
            onPress={handleDeletePress}
            style={styles.deleteLink}
          >
            <Trash2 size={14} color={colors.errorDark} />
            <Text style={styles.deleteLinkText}>
              {confirmDelete ? 'Tap again to delete account' : 'Delete Account & Data'}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.headRow}>
        <CloudOff size={20} color={colors.inkMuted} />
        <Text style={styles.cardTitle}>Family Account &amp; Cloud Sync</Text>
      </View>
      <Text style={styles.body}>
        Optional: Sign in or create a free parent account to back up and sync progress across Android, iOS, and Web. Guest play always stays 100% free and offline.
      </Text>

      {/* Sign In / Create Account segmented switch */}
      <View style={styles.modeRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === 'signin' }}
          onPress={() => {
            setMode('signin');
            setLocalError(null);
            setInfoMsg(null);
          }}
          style={[styles.modeBtn, mode === 'signin' && styles.modeBtnActive]}
        >
          <Text style={[styles.modeText, mode === 'signin' && styles.modeTextActive]}>
            Sign In
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === 'signup' }}
          onPress={() => {
            setMode('signup');
            setLocalError(null);
            setInfoMsg(null);
          }}
          style={[styles.modeBtn, mode === 'signup' && styles.modeBtnActive]}
        >
          <Text style={[styles.modeText, mode === 'signup' && styles.modeTextActive]}>
            Create Account
          </Text>
        </Pressable>
      </View>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Parent email address"
        placeholderTextColor={colors.inkMuted}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password (6+ characters)"
        placeholderTextColor={colors.inkMuted}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        style={[styles.input, { marginTop: 10 }]}
      />

      {localError ? <Text style={styles.errorText}>{localError}</Text> : null}
      {!localError && sync.error ? <Text style={styles.errorText}>{sync.error}</Text> : null}
      {infoMsg ? <Text style={styles.infoText}>{infoMsg}</Text> : null}

      <View style={{ marginTop: 12 }}>
        <TactileButton
          label={
            busy
              ? mode === 'signin'
                ? 'Signing in…'
                : 'Creating account…'
              : mode === 'signin'
              ? 'Sign In with Email'
              : 'Create Parent Account'
          }
          onPress={() => void handleSubmit()}
          disabled={busy}
          bg={colors.teal}
          lipColor={colors.tealDark}
          icon={<Mail size={16} color="#FFFFFF" />}
          fullWidth
          size="md"
        />
      </View>

      {mode === 'signin' && (
        <Pressable
          accessibilityRole="button"
          onPress={() => void handleResetPassword()}
          style={styles.forgotBtn}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>
      )}

      {/* Google Sign-In popup is only available on Web browsers */}
      {Platform.OS === 'web' && (
        <>
          <View style={styles.orRow}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>or</Text>
            <View style={styles.orLine} />
          </View>
          <TactileButton
            label={sync.syncing ? 'Signing in…' : 'Continue with Google'}
            onPress={() => void signIn()}
            bg={colors.reading}
            lipColor={colors.readingDark}
            fullWidth
            size="sm"
          />
          {sync.needsExternalBrowser ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => {
                void Linking.openURL(window.location.href);
              }}
              style={{ marginTop: 10, alignSelf: 'center' }}
            >
              <Text style={styles.forgotText}>Open in Browser to Sign In</Text>
            </Pressable>
          ) : null}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.card,
  },
  cardCompact: {
    marginBottom: 14,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  cardTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 16.5,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.bodySemi,
    fontSize: 13.5,
    color: colors.inkSoft,
    lineHeight: 20,
  },
  syncBadge: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.tealDark,
    marginTop: 6,
    marginBottom: 12,
  },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    padding: 4,
    marginTop: 12,
    marginBottom: 12,
    gap: 4,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  modeBtnActive: {
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  modeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.inkMuted,
  },
  modeTextActive: {
    color: colors.tealDark,
    fontFamily: fonts.bodyExtra,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    color: colors.ink,
  },
  errorText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.errorDark,
    marginTop: 10,
    lineHeight: 17,
  },
  infoText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.tealDark,
    backgroundColor: colors.tealLight,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
    lineHeight: 17,
  },
  forgotBtn: {
    alignSelf: 'center',
    marginTop: 10,
    paddingVertical: 4,
  },
  forgotText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 13,
    color: colors.reading,
    textDecorationLine: 'underline',
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 12,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  orText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
  },
  signedInActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
  deleteLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  deleteLinkText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 13,
    color: colors.errorDark,
  },
});
