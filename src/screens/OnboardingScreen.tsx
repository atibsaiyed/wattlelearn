import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Cloud,
  Feather,
  Flame,
  ShieldCheck,
  Sparkles,
  UserCheck,
  WifiOff,
} from 'lucide-react-native';
import { YEAR_LEVELS } from '../data/naplanMeta';
import { YEAR_PROFILES } from '../data/studyGuides';
import { useProgress } from '../store/storage';
import { YearLevel } from '../types';
import { colors, fonts, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from '../components/TactileButton';
import { BotanicalBackdrop } from '../components/BotanicalBackdrop';
import { AnimatedMascot } from '../components/AnimatedMascot';
import { FadeSlideIn } from '../components/FadeSlideIn';
import { ParentalGate } from '../components/ParentalGate';
import { ParentAuthCard } from '../components/ParentAuthCard';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { triggerTap } from '../utils/haptics';

interface OnboardingScreenProps {
  onComplete: (year: YearLevel, name: string, dailyGoal?: number) => void;
}

const GOAL_OPTIONS = [
  { goal: 4, label: 'Calm', mins: '5 min/day', desc: '4 bite-sized questions' },
  { goal: 8, label: 'Steady', mins: '10 min/day', desc: '8 questions · recommended' },
  { goal: 12, label: 'Keen', mins: '15 min/day', desc: '12 questions + deep practice' },
];

const YEAR_AGES: Record<YearLevel, string> = {
  3: 'Ages 8–9',
  5: 'Ages 10–11',
  7: 'Ages 12–13',
  9: 'Ages 14–15',
};

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const { sync, state } = useProgress();
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [year, setYear] = useState<YearLevel>(5);
  const [name, setName] = useState('');
  const [dailyGoal, setDailyGoal] = useState(8);
  const [showParentGate, setShowParentGate] = useState(false);
  const [gateUnlocked, setGateUnlocked] = useState(false);
  const [gatePurpose, setGatePurpose] = useState<'login' | 'return'>('login');
  const [parentNotice, setParentNotice] = useState<string | null>(null);

  const profile = YEAR_PROFILES[year];

  const next = (target: 0 | 1 | 2 | 3) => {
    triggerTap(state.hapticsEnabled);
    setParentNotice(null);
    setStep(target);
  };

  const handleParentLoginClick = (purpose: 'login' | 'return') => {
    setGatePurpose(purpose);
    setGateUnlocked(false);
    setShowParentGate(true);
  };

  if (showParentGate) {
    return (
      <View style={styles.screen}>
        <BotanicalBackdrop variant="cream" height={260} />
        <ScrollView contentContainerStyle={styles.gateScroll} keyboardShouldPersistTaps="handled">
          <View style={styles.inner}>
            <Pressable
              onPress={() => {
                setShowParentGate(false);
                setGateUnlocked(false);
              }}
              style={styles.backPill}
              accessibilityRole="button"
            >
              <ArrowLeft size={16} color={colors.inkSoft} />
              <Text style={styles.backPillText}>Back</Text>
            </Pressable>
            {!gateUnlocked ? (
              <ParentalGate onUnlocked={() => setGateUnlocked(true)} />
            ) : (
              <ParentAuthCard
                onAuthenticated={() => {
                  setShowParentGate(false);
                  setGateUnlocked(false);
                  setParentNotice('Signed in! Progress will back up automatically across devices.');
                  if (gatePurpose === 'return') {
                    onComplete(year, name, dailyGoal);
                  }
                }}
              />
            )}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {step === 0 ? (
        <BotanicalBackdrop variant="teal" height={340} />
      ) : (
        <BotanicalBackdrop variant="cream" height={220} />
      )}
      <ConfettiBurst active={step === 3} />

      <ScrollView
        style={{ flex: 1, zIndex: 2 }}
        contentContainerStyle={[
          styles.content,
          step === 0 && { justifyContent: 'space-between', paddingTop: 28 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          {/* Top progress bar for steps 1–3 */}
          {step > 0 && (
            <View style={styles.stepTop}>
              <Pressable
                onPress={() => next((step - 1) as 0 | 1 | 2)}
                style={styles.backBtn}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <ArrowLeft size={20} color={colors.inkSoft} />
              </Pressable>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(step / 3) * 100}%` },
                  ]}
                />
              </View>
              <Text style={styles.stepCount}>{step}/3</Text>
            </View>
          )}

          {/* ── STEP 0: WELCOME HERO ── */}
          {step === 0 && (
            <FadeSlideIn key="step0" style={styles.stepWrap}>
              <View style={styles.freeRibbon}>
                <Sparkles size={13} color={colors.goldText} />
                <Text style={styles.freeRibbonText}>
                  100% Free Forever · Zero Ads · Zero Paywalls
                </Text>
              </View>

              <View style={{ marginTop: 14, marginBottom: 14 }}>
                <AnimatedMascot
                  size={126}
                  mood="wave"
                  ringColor={colors.gold}
                  haloColor="rgba(255, 255, 255, 0.2)"
                />
              </View>

              <Text style={styles.heroBrand}>WattleLearn</Text>
              <Text style={styles.heroLead}>
                Calm, joyful NAPLAN learning built for Australian students &amp; parents.
              </Text>

              <View style={styles.featureCard}>
                <View style={styles.featureRow}>
                  <View style={[styles.featIcon, { backgroundColor: colors.readingLight }]}>
                    <BookOpen size={18} color={colors.reading} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.featTitle}>All 4 NAPLAN domains</Text>
                    <Text style={styles.featSub}>
                      240+ original questions, 12 stories &amp; Australian Curriculum v9.0 guides
                    </Text>
                  </View>
                </View>

                <View style={styles.featDivider} />

                <View style={styles.featureRow}>
                  <View style={[styles.featIcon, { backgroundColor: colors.writingLight }]}>
                    <Feather size={18} color={colors.writing} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.featTitle}>Teach-first + Hybrid Writing</Text>
                    <Text style={styles.featSub}>
                      Gentle hints, Read-Aloud helper &amp; Paper/Digital 5-30-5 writing timer
                    </Text>
                  </View>
                </View>

                <View style={styles.featDivider} />

                <View style={styles.featureRow}>
                  <View style={[styles.featIcon, { backgroundColor: colors.tealLight }]}>
                    <ShieldCheck size={18} color={colors.teal} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.featTitle}>Kid-safe &amp; offline ready</Text>
                    <Text style={styles.featSub}>
                      No forced child sign-up, no tracking, zero punishing score drops
                    </Text>
                  </View>
                </View>
              </View>

              <TactileButton
                label="Start Free Quest"
                onPress={() => next(1)}
                bg={colors.gold}
                lipColor={colors.goldDark}
                textColor={colors.ink}
                icon={<ArrowRight size={19} color={colors.ink} />}
                fullWidth
                size="lg"
                testID="onboarding-start-btn"
              />

              <Pressable
                onPress={() => handleParentLoginClick('return')}
                style={styles.loginLink}
                accessibilityRole="button"
              >
                <UserCheck size={15} color={colors.tealDark} />
                <Text style={styles.loginLinkText}>
                  Parent? Sign in to restore progress
                </Text>
              </Pressable>

              <Text style={styles.disclaimerTiny}>
                Independent learning resource — not affiliated with or endorsed by ACARA.
              </Text>
            </FadeSlideIn>
          )}

          {/* ── STEP 1: YEAR LEVEL ── */}
          {step === 1 && (
            <FadeSlideIn key="step1" style={styles.stepWrap}>
              <Text style={styles.stepTitle}>Which year level?</Text>
              <Text style={styles.stepSub}>
                Everything adapts immediately — reading passages, maths diagrams, timers, and writing rules.
              </Text>

              <View style={styles.yearGrid}>
                {YEAR_LEVELS.map((y) => {
                  const active = year === y;
                  return (
                    <Pressable
                      key={y}
                      onPress={() => {
                        triggerTap(state.hapticsEnabled);
                        setYear(y);
                      }}
                      style={({ pressed }) => [
                        styles.yearCard,
                        active && styles.yearCardActive,
                        pressed && { transform: [{ scale: 0.97 }] },
                      ]}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Text style={[styles.yearBig, active && { color: '#FFFFFF' }]}>
                        Year {y}
                      </Text>
                      <Text
                        style={[
                          styles.yearAge,
                          active && { color: 'rgba(255,255,255,0.88)' },
                        ]}
                      >
                        {YEAR_AGES[y]}
                      </Text>
                      {active && (
                        <View style={styles.yearCheck}>
                          <Check size={13} color={colors.tealDark} strokeWidth={3} />
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>

              {/* Live Year Format Preview */}
              <View style={styles.previewCard}>
                <View style={styles.previewHead}>
                  <Sparkles size={15} color={colors.teal} />
                  <Text style={styles.previewHeadText}>
                    Year {year} Preview · 2027 Format
                  </Text>
                </View>
                <Text style={styles.previewTitle}>{profile.headline}</Text>
                <Text style={styles.previewBody}>
                  Writing: <Text style={styles.bold}>{profile.writingFormat}</Text>
                </Text>
                <Text style={styles.previewBody}>
                  Numeracy:{' '}
                  <Text style={styles.bold}>
                    {year >= 7
                      ? 'Non-Calculator first, then Calculator'
                      : 'No calculator (mental & visual maths)'}
                  </Text>
                </Text>
                <View style={styles.chipRow}>
                  {profile.focusTopics.slice(0, 3).map((tag) => (
                    <View key={tag} style={styles.chip}>
                      <Text style={styles.chipText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <TactileButton
                label={`Continue as Year ${year}`}
                onPress={() => next(2)}
                bg={colors.teal}
                lipColor={colors.tealDark}
                icon={<ArrowRight size={18} color="#FFFFFF" />}
                fullWidth
                size="lg"
              />
            </FadeSlideIn>
          )}

          {/* ── STEP 2: NAME & DAILY CALM GOAL ── */}
          {step === 2 && (
            <FadeSlideIn key="step2" style={styles.stepWrap}>
              <AnimatedMascot size={76} mood="idle" ringColor={colors.tealMid} />
              <Text style={[styles.stepTitle, { marginTop: 10 }]}>Personalise your quest</Text>
              <Text style={styles.stepSub}>
                Short, calm daily sessions build real confidence — zero burnout.
              </Text>

              <View style={styles.card}>
                <Text style={styles.label}>Optional first name or nickname</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Maya (stays on this device)"
                  placeholderTextColor={colors.inkMuted}
                  style={styles.input}
                  maxLength={24}
                />

                <Text style={[styles.label, { marginTop: 18 }]}>Daily calm goal</Text>
                <View style={styles.goalList}>
                  {GOAL_OPTIONS.map((opt) => {
                    const active = dailyGoal === opt.goal;
                    return (
                      <Pressable
                        key={opt.goal}
                        onPress={() => {
                          triggerTap(state.hapticsEnabled);
                          setDailyGoal(opt.goal);
                        }}
                        style={[styles.goalRow, active && styles.goalRowActive]}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                      >
                        <View
                          style={[
                            styles.goalIcon,
                            { backgroundColor: active ? colors.teal : colors.bgElevated },
                          ]}
                        >
                          <Flame
                            size={16}
                            color={active ? '#FFFFFF' : colors.writing}
                            fill={active ? '#FFFFFF' : 'transparent'}
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.goalTitle, active && { color: colors.tealDark }]}>
                            {opt.label} · {opt.mins}
                          </Text>
                          <Text style={styles.goalSub}>{opt.desc}</Text>
                        </View>
                        {active && <Check size={18} color={colors.teal} strokeWidth={3} />}
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <TactileButton
                label="Almost Ready!"
                onPress={() => next(3)}
                bg={colors.teal}
                lipColor={colors.tealDark}
                icon={<ArrowRight size={18} color="#FFFFFF" />}
                fullWidth
                size="lg"
              />
            </FadeSlideIn>
          )}

          {/* ── STEP 3: OPTIONAL PARENT ACCOUNT & LAUNCH ── */}
          {step === 3 && (
            <FadeSlideIn key="step3" style={styles.stepWrap}>
              <AnimatedMascot size={92} mood="celebrate" ringColor={colors.gold} />
              <Text style={[styles.stepTitle, { marginTop: 10 }]}>
                {name.trim() ? `${name.trim()}’s quest is ready!` : 'Your quest is ready!'}
              </Text>
              <Text style={styles.stepSub}>
                Year {year} · {dailyGoal} questions/day · 100% free &amp; ad-free.
              </Text>

              {/* Kid-safe optional login choice */}
              <View style={styles.card}>
                <View style={styles.syncHead}>
                  <Cloud size={19} color={colors.reading} />
                  <Text style={styles.cardTitle}>Optional Parent Account</Text>
                </View>
                <Text style={styles.cardBody}>
                  {sync.user
                    ? `Signed in as ${sync.user.email ?? 'Parent Account'}. Your child’s progress syncs automatically.`
                    : 'No account needed to play! Parents can optionally sign in (behind a quick grown-up check) to back up progress across devices.'}
                </Text>

                {parentNotice ? (
                  <View style={styles.noticeBox}>
                    <Text style={styles.noticeText}>{parentNotice}</Text>
                  </View>
                ) : null}

                {!sync.user && (
                  <Pressable
                    onPress={() => handleParentLoginClick('login')}
                    style={styles.secondaryLoginBtn}
                    accessibilityRole="button"
                  >
                    <ShieldCheck size={16} color={colors.reading} />
                    <Text style={styles.secondaryLoginText}>
                      Parent Sign In (Optional)
                    </Text>
                  </Pressable>
                )}
              </View>

              <TactileButton
                label="Launch My NAPLAN Quest"
                onPress={() => onComplete(year, name, dailyGoal)}
                bg={colors.gold}
                lipColor={colors.goldDark}
                textColor={colors.ink}
                icon={<ArrowRight size={19} color={colors.ink} />}
                fullWidth
                size="lg"
                testID="onboarding-finish-btn"
              />

              <View style={styles.offlineHint}>
                <WifiOff size={14} color={colors.inkMuted} />
                <Text style={styles.offlineHintText}>
                  No account required · Saves automatically offline
                </Text>
              </View>
            </FadeSlideIn>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  gateScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: 18,
    paddingBottom: 28,
  },
  inner: {
    width: '100%',
    maxWidth: 460,
    alignItems: 'center',
  },
  stepWrap: {
    width: '100%',
    alignItems: 'center',
  },
  stepTop: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: 14,
  },
  backPillText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13.5,
    color: colors.inkSoft,
  },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.teal,
  },
  stepCount: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.inkMuted,
    minWidth: 28,
    textAlign: 'right',
  },
  freeRibbon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.goldLight,
    borderWidth: 1,
    borderColor: '#F2CF7E',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  freeRibbonText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11.5,
    color: colors.goldText,
  },
  heroBrand: {
    fontFamily: fonts.display,
    fontSize: 38,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  heroLead: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: 'rgba(255,255,255,0.92)',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 4,
    marginBottom: 18,
    maxWidth: 340,
  },
  featureCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: 18,
    ...shadows.floating,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  featSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkSoft,
    lineHeight: 17,
    marginTop: 1,
  },
  featDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  loginLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  loginLinkText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 13.5,
    color: colors.tealDark,
  },
  disclaimerTiny: {
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    color: colors.inkMuted,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 15,
  },
  stepTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: 6,
  },
  stepSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 14.5,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 18,
    maxWidth: 360,
  },
  yearGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  yearCard: {
    flexBasis: '47%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 2,
    borderColor: colors.border,
    borderBottomWidth: 5,
    paddingVertical: 20,
    alignItems: 'center',
    position: 'relative',
    ...shadows.card,
  },
  yearCardActive: {
    backgroundColor: colors.teal,
    borderColor: colors.tealDark,
  },
  yearBig: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.ink,
  },
  yearAge: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
    marginTop: 2,
  },
  yearCheck: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewCard: {
    width: '100%',
    backgroundColor: colors.tealLight,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: '#BFE4DD',
    padding: spacing.lg,
    marginBottom: 18,
  },
  previewHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  previewHeadText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11.5,
    color: colors.tealDark,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  previewTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 17,
    color: colors.ink,
    marginBottom: 6,
  },
  previewBody: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkSoft,
    lineHeight: 19,
    marginBottom: 3,
  },
  bold: {
    fontFamily: fonts.bodyExtra,
    color: colors.ink,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  chip: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#BFE4DD',
  },
  chipText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11.5,
    color: colors.tealDark,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: 18,
    ...shadows.card,
  },
  label: {
    fontFamily: fonts.displaySemi,
    fontSize: 14.5,
    color: colors.ink,
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: fonts.bodySemi,
    fontSize: 15.5,
    color: colors.ink,
  },
  goalList: {
    gap: 10,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.bg,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  goalRowActive: {
    backgroundColor: colors.tealLight,
    borderColor: colors.teal,
  },
  goalIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  goalSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
  syncHead: {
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
  cardBody: {
    fontFamily: fonts.bodySemi,
    fontSize: 13.5,
    color: colors.inkSoft,
    lineHeight: 20,
    marginBottom: 12,
  },
  noticeBox: {
    backgroundColor: colors.goldLight,
    borderRadius: radius.md,
    padding: 10,
    marginBottom: 12,
  },
  noticeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.goldText,
    lineHeight: 17,
  },
  secondaryLoginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.reading,
    backgroundColor: colors.readingLight,
  },
  secondaryLoginText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 13.5,
    color: colors.reading,
  },
  offlineHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
  },
  offlineHintText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
});
