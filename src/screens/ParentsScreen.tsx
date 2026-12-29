import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Cloud, CloudOff, Info, LogOut, ShieldCheck, Trash2 } from 'lucide-react-native';
import { Linking } from 'react-native';
import { useProgress } from '../store/storage';
import { YEAR_LEVELS } from '../data/naplanMeta';
import { ALL_QUESTIONS } from '../data';
import { getYearTopicInsights } from '../store/progress';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows, spacing } from '../theme/tokens';
import { ParentalGate } from '../components/ParentalGate';
import { TactileButton } from '../components/TactileButton';

const GOALS = [5, 10, 15, 20];

export const ParentsScreen: React.FC = () => {
  const {
    state,
    sync,
    setYear,
    setStudentName,
    setDailyGoal,
    toggleHaptics,
    resetAllProgress,
    signIn,
    signOut,
  } = useProgress();
  const [unlocked, setUnlocked] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.studentName);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    if (Platform.OS === 'web') {
      if (!confirmReset) {
        setConfirmReset(true);
        return;
      }
      resetAllProgress();
      setNameDraft('');
      setConfirmReset(false);
      return;
    }
    Alert.alert(
      'Reset all progress?',
      'This clears all XP, streaks, badges, and saved writing drafts stored on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetAllProgress();
            setNameDraft('');
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.inner}>
        <Text style={styles.pageTitle}>Parents & Settings</Text>
        <Text style={styles.pageSub}>
          Safe controls, NAPLAN guide, and privacy promise.
        </Text>

        {!unlocked ? (
          <ParentalGate onUnlocked={() => setUnlocked(true)} />
        ) : (
          <View style={styles.stack}>
            {/* Optional Family Sign-In & Sync Across Devices */}
            <View style={styles.card}>
              <View style={styles.headRow}>
                {sync.user ? (
                  <Cloud size={20} color={colors.teal} />
                ) : (
                  <CloudOff size={20} color={colors.inkMuted} />
                )}
                <Text style={styles.cardTitle}>Family Account & Cloud Sync</Text>
              </View>
              {sync.user ? (
                <>
                  <Text style={styles.body}>
                    Signed in as <Text style={{ fontFamily: fonts.bodyExtra }}>{sync.user.email ?? 'Google Account'}</Text>.
                    {' '}Your XP, streaks, badges, and writing drafts back up automatically across devices.
                  </Text>
                  <Text style={[styles.body, { fontSize: 12.5, color: colors.tealDark, marginTop: 4, marginBottom: 12 }]}>
                    {sync.syncing ? 'Syncing now…' : 'Up to date'}
                  </Text>
                  <TactileButton
                    label="Sign Out"
                    size="sm"
                    bg={colors.bgElevated}
                    lipColor={colors.borderStrong}
                    textColor={colors.ink}
                    icon={<LogOut size={15} color={colors.ink} />}
                    onPress={() => void signOut()}
                  />
                </>
              ) : (
                <>
                  <Text style={[styles.body, { marginBottom: 12 }]}>
                    Optional: Sign in with a parent’s Google account to back up and sync progress across phone, tablet, and web. Guest play stays free forever.
                  </Text>
                  {sync.error ? (
                    <Text style={[styles.body, { color: colors.errorDark, marginBottom: 10 }]}>
                      {sync.error}
                    </Text>
                  ) : null}
                  <TactileButton
                    label={sync.syncing ? 'Signing in…' : 'Sign in with Google'}
                    onPress={() => void signIn()}
                    bg={colors.reading}
                    lipColor={colors.readingDark}
                    size="md"
                  />
                  {sync.needsExternalBrowser && Platform.OS === 'web' ? (
                    <Pressable
                      accessibilityRole="link"
                      onPress={() => {
                        void Linking.openURL(window.location.href);
                      }}
                      style={{ marginTop: 10 }}
                    >
                      <Text style={{ fontFamily: fonts.bodyExtra, fontSize: 13, color: colors.reading, textDecorationLine: 'underline' }}>
                        Open in Browser to Sign In
                      </Text>
                    </Pressable>
                  ) : null}
                </>
              )}
            </View>

            {/* Learner Settings */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Learner Profile</Text>
              <Text style={styles.label}>Nickname (stored on device only)</Text>
              <View style={styles.nameRow}>
                <TextInput
                  value={nameDraft}
                  onChangeText={setNameDraft}
                  placeholder="Optional first name"
                  placeholderTextColor={colors.inkMuted}
                  style={styles.input}
                  maxLength={24}
                />
                <TactileButton
                  label="Save"
                  size="sm"
                  style={{ height: 44 }}
                  onPress={() => setStudentName(nameDraft)}
                />
              </View>

              <Text style={[styles.label, { marginTop: 14 }]}>Year Level</Text>
              <View style={styles.chipRow}>
                {YEAR_LEVELS.map((y) => (
                  <Pressable
                    key={y}
                    accessibilityRole="button"
                    accessibilityState={{ selected: state.year === y }}
                    onPress={() => setYear(y)}
                    style={[styles.chip, state.year === y && styles.chipActive]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        state.year === y && styles.chipTextActive,
                      ]}
                    >
                      Year {y}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={[styles.label, { marginTop: 14 }]}>
                Daily Practice Goal (questions/day)
              </Text>
              <View style={styles.chipRow}>
                {GOALS.map((g) => (
                  <Pressable
                    key={g}
                    accessibilityRole="button"
                    accessibilityState={{ selected: state.dailyGoal === g }}
                    onPress={() => setDailyGoal(g)}
                    style={[styles.chip, state.dailyGoal === g && styles.chipActive]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        state.dailyGoal === g && styles.chipTextActive,
                      ]}
                    >
                      {g} Qs
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.switchRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.switchLabel}>Tactile Haptics (Mobile)</Text>
                  <Text style={styles.switchHint}>Gentle vibration feedback on answers</Text>
                </View>
                <Switch
                  value={state.hapticsEnabled}
                  onValueChange={toggleHaptics}
                  trackColor={{ false: colors.border, true: colors.tealMid }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>

            {/* Parent Weekly Snapshot */}
            {(() => {
              const ins = getYearTopicInsights(state, state.year, ALL_QUESTIONS);
              return (
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>Year {state.year} Parent Snapshot</Text>
                  <Text style={[styles.body, { marginBottom: 8 }]}>
                    <Text style={{ fontFamily: fonts.bodyExtra, color: colors.successDark }}>Strengths: </Text>
                    {ins.strengths.length > 0
                      ? ins.strengths.map((s) => s.topic).join(', ')
                      : 'Complete a quest to discover top strengths!'}
                  </Text>
                  <Text style={[styles.body, { marginBottom: 8 }]}>
                    <Text style={{ fontFamily: fonts.bodyExtra, color: colors.conventionsDark }}>Focus this week: </Text>
                    {ins.focusTopics.length > 0
                      ? ins.focusTopics.map((f) => f.topic).join(', ')
                      : 'No tricky topics flagged yet — keep a calm 10-min daily habit!'}
                  </Text>
                  <Text style={[styles.body, { fontSize: 12.5, color: colors.inkMuted }]}>
                    Tip: Short, calm 10-minute sessions build more confidence than cramming full tests.
                  </Text>
                </View>
              );
            })()}

            {/* Privacy & Store Compliance Promise */}
            <View style={styles.card}>
              <View style={styles.headRow}>
                <ShieldCheck size={20} color={colors.teal} />
                <Text style={styles.cardTitle}>Kid-Safe Privacy Promise</Text>
              </View>
              <Text style={styles.body}>
                • 100% Free — no subscriptions, paywalls, or in-app purchases.{'\n'}
                • Zero ads & zero third-party ad/tracking SDKs.{'\n'}
                • Play as a guest with local-only storage, or optionally sign in with a parent’s Google account to back up and sync progress privately across devices.{'\n'}
                • Designed with a Parental Gate for Apple Kids Category & Google Play Families readiness.
              </Text>
            </View>

            {/* NAPLAN Quick Guide & Legal Disclaimer */}
            <View style={styles.card}>
              <View style={styles.headRow}>
                <Info size={20} color={colors.reading} />
                <Text style={styles.cardTitle}>About NAPLAN & Disclaimer</Text>
              </View>
              <Text style={styles.body}>
                NAPLAN tests fundamental literacy and numeracy aligned with the Australian Curriculum v9.0 for Years 3, 5, 7, and 9 across Writing, Reading, Conventions of Language, and Numeracy. The official 2027 test window runs Wednesday 10 March to Monday 22 March 2027 (9 days). Results are reported against 4 proficiency levels: Exceeding, Strong, Developing, and Needs additional support.
              </Text>
              <Text style={[styles.body, { marginTop: 8 }]}>
                Writing format update: Year 3 Writing is completed on paper. In November 2026, Australia’s education ministers agreed Year 5 Writing will return to pen and paper from 2028 (subject to ACARA implementation advice).
              </Text>
              <Text style={[styles.body, { marginTop: 8, color: colors.inkMuted }]}>
                Disclaimer: NAPLAN® is a registered trademark of the Australian Curriculum, Assessment and Reporting Authority (ACARA). WattleLearn is an independent free practice app and is not affiliated with, sponsored, or endorsed by ACARA. All passages, prompts, and questions are 100% original. Practice levels shown in-app are learning guides only, not official NAPLAN scores.
              </Text>
            </View>

            {/* Danger Zone */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Reset Device Data</Text>
              <Text style={[styles.body, { marginBottom: 12 }]}>
                Clear all saved progress, XP, badges, and writing drafts from this device.
              </Text>
              <TactileButton
                label={confirmReset ? 'Tap again to confirm reset' : 'Reset All Progress'}
                onPress={handleReset}
                bg={colors.error}
                lipColor={colors.errorDark}
                icon={<Trash2 size={16} color="#FFFFFF" />}
              />
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  inner: { width: '100%', maxWidth: MAX_CONTENT_WIDTH },
  pageTitle: {
    fontFamily: fonts.display,
    fontSize: 27,
    color: colors.ink,
    marginBottom: 4,
  },
  pageSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 14.5,
    color: colors.inkSoft,
    marginBottom: spacing.lg,
  },
  stack: { gap: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.card,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 17,
    color: colors.ink,
    marginBottom: 4,
  },
  label: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.inkSoft,
    marginBottom: 6,
  },
  nameRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  input: {
    flex: 1,
    minWidth: 0,
    height: 44,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    paddingHorizontal: 12,
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    color: colors.ink,
  },
  chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: {
    flex: 1,
    minWidth: 70,
    paddingVertical: 9,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.teal,
    borderColor: colors.tealDark,
  },
  chipText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 13.5,
    color: colors.inkSoft,
  },
  chipTextActive: { color: '#FFFFFF' },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.bgElevated,
  },
  switchLabel: {
    fontFamily: fonts.bodyExtra,
    fontSize: 14,
    color: colors.ink,
  },
  switchHint: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 13.8,
    color: colors.inkSoft,
    lineHeight: 20,
  },
});
