import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Feather,
  Flame,
  GraduationCap,
  Lightbulb,
  RotateCcw,
  Sparkles,
  SpellCheck2,
  Star,
  X,
  Zap,
} from 'lucide-react-native';
import { useProgress } from '../store/storage';
import { DOMAIN_INFO, OFFICIAL_TEST_ORDER, YEAR_LEVELS, getXpLevel } from '../data/naplanMeta';
import { getGuidesForYear, StudyGuide, YEAR_PROFILES } from '../data/studyGuides';
import { getQuestionCount } from '../data';
import { getDomainProficiency } from '../store/progress';
import { QuizDomain, QuizSessionConfig, TabRoute, YearLevel } from '../types';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows, spacing } from '../theme/tokens';
import { ProgressRing } from '../components/ProgressRing';
import { TactileButton } from '../components/TactileButton';
import { ProficiencyPill } from '../components/ProficiencyPill';
import { SpeakButton } from '../components/SpeakButton';
import { triggerTap } from '../utils/haptics';

interface HomeScreenProps {
  onStartQuiz: (config: QuizSessionConfig) => void;
  onNavigate: (tab: TabRoute) => void;
}

const DOMAIN_ICONS: Record<string, any> = {
  reading: BookOpen,
  conventions: SpellCheck2,
  numeracy: Calculator,
  writing: Feather,
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStartQuiz, onNavigate }) => {
  const { width } = useWindowDimensions();
  const isCompact = width < 480;
  const { state, setYear } = useProgress();
  const lvl = getXpLevel(state.xp);
  const dailyPct = Math.min(1, state.todayCount / Math.max(1, state.dailyGoal));
  const goalMet = state.todayCount >= state.dailyGoal;
  const profile = YEAR_PROFILES[state.year];
  const guides = getGuidesForYear(state.year);

  const [activeGuide, setActiveGuide] = useState<StudyGuide | null>(null);
  const [switchBanner, setSwitchBanner] = useState<string | null>(null);
  const swapAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    swapAnim.setValue(0.86);
    Animated.spring(swapAnim, {
      toValue: 1,
      speed: 22,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  }, [state.year, swapAnim]);

  const yearMistakes = state.mistakeIds.filter((id) =>
    id.includes(`${state.year}-`)
  );

  const greeting = state.studentName ? `G’day, ${state.studentName}!` : 'G’day, explorer!';

  const handleYear = (y: YearLevel) => {
    if (y === state.year) return;
    triggerTap(state.hapticsEnabled);
    setYear(y);
    const yp = YEAR_PROFILES[y];
    const totalQs =
      getQuestionCount(y, 'reading') +
      getQuestionCount(y, 'conventions') +
      getQuestionCount(y, 'numeracy');
    setSwitchBanner(`Switched to Year ${y} (${yp.ages}) · ${totalQs} Qs & ${yp.writingFormat}`);
    setTimeout(() => {
      setSwitchBanner((curr) => (curr?.startsWith(`Switched to Year ${y}`) ? null : curr));
    }, 3000);
  };

  const handleDailyMix = () => {
    triggerTap(state.hapticsEnabled);
    onStartQuiz({
      mode: 'daily',
      domain: 'mixed',
      year: state.year,
      title: `Year ${state.year} Daily Quest`,
    });
  };

  const handleMistakes = () => {
    triggerTap(state.hapticsEnabled);
    onStartQuiz({
      mode: 'mistakes',
      domain: 'mixed',
      year: state.year,
      title: `Review ${state.mistakeIds.length} Missed`,
      questionIds: state.mistakeIds.slice(0, 10),
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.inner}>
        {/* Top brand bar + Streak/XP pills */}
        <View style={styles.topRow}>
          <View style={styles.brandLockup}>
            <Image
              source={require('../../assets/roo-mascot.png')}
              style={[styles.avatar, isCompact && { width: 38, height: 38, borderRadius: 19 }]}
              resizeMode="contain"
              accessibilityLabel="Roo mascot avatar"
            />
            <View>
              <Text style={[styles.brandName, isCompact && { fontSize: 19, lineHeight: 22 }]}>
                WattleLearn
              </Text>
              <Text style={[styles.brandTag, isCompact && { fontSize: 10.5 }]}>
                Free NAPLAN Quest
              </Text>
            </View>
          </View>

          <View style={[styles.statsPills, isCompact && { gap: 6 }]}>
            <View
              style={[
                styles.statPill,
                { backgroundColor: colors.writingLight },
                isCompact && { paddingHorizontal: 9, paddingVertical: 6 },
              ]}
            >
              <Flame
                size={isCompact ? 14 : 16}
                color={colors.writing}
                fill={state.streak > 0 ? colors.writing : 'transparent'}
              />
              <Text style={[styles.statText, { color: colors.writingDark }, isCompact && { fontSize: 13 }]}>
                {state.streak}
              </Text>
            </View>
            <View
              style={[
                styles.statPill,
                { backgroundColor: colors.goldLight },
                isCompact && { paddingHorizontal: 9, paddingVertical: 6 },
              ]}
            >
              <Star size={isCompact ? 14 : 16} color={colors.goldDark} fill={colors.gold} />
              <Text style={[styles.statText, { color: colors.goldText }, isCompact && { fontSize: 13 }]}>
                {state.xp} XP
              </Text>
            </View>
          </View>
        </View>

        {/* Year Level Selector */}
        <View style={styles.yearRow} accessibilityRole="tablist">
          {YEAR_LEVELS.map((y) => {
            const active = state.year === y;
            return (
              <Pressable
                key={y}
                onPress={() => handleYear(y)}
                style={({ pressed }) => [
                  styles.yearChip,
                  active && styles.yearChipActive,
                  pressed && { opacity: 0.85 },
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`Select Year ${y}`}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.yearChipText,
                    isCompact && { fontSize: 13 },
                    active && styles.yearChipTextActive,
                  ]}
                >
                  Year {y}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Live Year Switch Toast */}
        {switchBanner && (
          <View style={styles.switchToast}>
            <Sparkles size={14} color={colors.tealDark} />
            <Text style={styles.switchToastText}>{switchBanner}</Text>
          </View>
        )}

        {/* Animated Year-Tailored Content Container */}
        <Animated.View
          style={{
            opacity: swapAnim,
            transform: [
              {
                translateY: swapAnim.interpolate({
                  inputRange: [0.86, 1],
                  outputRange: [8, 0],
                }),
              },
            ],
          }}
        >
        {/* Hero Welcome Card with Roo */}
        <View
          style={[
            styles.heroCard,
            isCompact && { flexDirection: 'column', alignItems: 'stretch', padding: spacing.lg },
          ]}
        >
          {isCompact ? (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <View style={{ flex: 1 }}>
                  <View style={styles.levelBadge}>
                    <Sparkles size={12} color={colors.goldText} />
                    <Text style={styles.levelBadgeText}>
                      Year {state.year} · Lv.{lvl.current.level} {lvl.current.title}
                    </Text>
                  </View>
                  <Text style={[styles.heroTitle, { fontSize: 23, lineHeight: 27 }]}>{greeting}</Text>
                  <Text style={[styles.heroSub, { fontSize: 13.5, lineHeight: 19, marginBottom: 0 }]}>
                    {profile.headline} · {profile.ages}
                  </Text>
                </View>
                <Image
                  source={require('../../assets/roo-mascot.png')}
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 20,
                    backgroundColor: colors.bg,
                    borderWidth: 2.5,
                    borderColor: 'rgba(255,255,255,0.45)',
                  }}
                  resizeMode="contain"
                  accessibilityLabel="Roo the kangaroo cheering with a golden pencil"
                />
              </View>
              <TactileButton
                label={`Start Year ${state.year} Daily Quest`}
                onPress={handleDailyMix}
                fullWidth
                bg={colors.gold}
                lipColor={colors.goldDark}
                textColor={colors.ink}
                icon={<Zap size={17} color={colors.ink} fill={colors.ink} />}
                testID="start-daily-quest"
              />
            </>
          ) : (
            <>
              <View style={styles.heroLeft}>
                <View style={styles.levelBadge}>
                  <Sparkles size={13} color={colors.goldText} />
                  <Text style={styles.levelBadgeText}>
                    Year {state.year} · Lv.{lvl.current.level} {lvl.current.title}
                  </Text>
                </View>
                <Text style={styles.heroTitle}>{greeting}</Text>
                <Text style={styles.heroSub}>
                  {profile.headline} ({profile.ages}) —{' '}
                  {goalMet
                    ? 'Daily goal smashed! Keep hopping.'
                    : `${Math.max(0, state.dailyGoal - state.todayCount)} quick questions to hit today’s goal.`}
                </Text>
                <View style={styles.heroActions}>
                  <TactileButton
                    label={`Start Year ${state.year} Daily Quest`}
                    onPress={handleDailyMix}
                    bg={colors.gold}
                    lipColor={colors.goldDark}
                    textColor={colors.ink}
                    icon={<Zap size={17} color={colors.ink} fill={colors.ink} />}
                    testID="start-daily-quest"
                  />
                </View>
              </View>

              <View style={styles.heroRight}>
                <Image
                  source={require('../../assets/roo-mascot.png')}
                  style={styles.mascotImg}
                  resizeMode="contain"
                  accessibilityLabel="Roo the kangaroo cheering with a golden pencil"
                />
              </View>
            </>
          )}
        </View>

        {/* Year-Specific Overview & Focus Card */}
        <View style={styles.yearProfileCard}>
          <View style={styles.yearProfileHead}>
            <View style={styles.yearProfileIcon}>
              <GraduationCap size={19} color={colors.tealDark} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.yearProfileTitle}>
                What’s inside Year {state.year} ({profile.ages})
              </Text>
            </View>
            <View style={styles.yearHighlightPill}>
              <Text style={styles.yearHighlightText}>{profile.highlightBadge}</Text>
            </View>
          </View>
          <Text style={styles.yearProfileDesc}>{profile.summary}</Text>
          <View style={styles.topicChipWrap}>
            {profile.focusTopics.map((topic) => (
              <View key={topic} style={styles.topicChip}>
                <Text style={styles.topicChipText}>{topic}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Compact Daily Goal & XP Strip */}
        <View style={styles.goalStrip}>
          <ProgressRing
            size={60}
            strokeWidth={7}
            progress={dailyPct}
            color={goalMet ? colors.success : colors.teal}
            trackColor={colors.bgElevated}
          >
            <Text style={styles.ringVal}>
              {state.todayCount}/{state.dailyGoal}
            </Text>
          </ProgressRing>

          <View style={styles.goalInfo}>
            <Text style={styles.goalTitle}>
              {goalMet ? 'Daily Goal Complete!' : 'Today’s Learning Goal'}
            </Text>
            <Text style={styles.goalSub}>
              {lvl.next.minXp - state.xp > 0
                ? `${lvl.next.minXp - state.xp} XP to reach Lv.${lvl.next.level} ${lvl.next.title}`
                : 'Max level champion!'}
            </Text>
            <View style={styles.xpTrack}>
              <View
                style={[
                  styles.xpFill,
                  { width: `${Math.round(lvl.progress * 100)}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Optional Review Missed Questions Banner */}
        {state.mistakeIds.length > 0 && (
          <Pressable
            onPress={handleMistakes}
            style={({ pressed }) => [
              styles.mistakeBanner,
              pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] },
            ]}
          >
            <View style={styles.mistakeIcon}>
              <RotateCcw size={20} color={colors.conventions} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.mistakeTitle}>
                Practice {state.mistakeIds.length} tricky question{state.mistakeIds.length > 1 ? 's' : ''}
              </Text>
              <Text style={styles.mistakeSub}>
                Clear missed items to turn them into mastered XP!
              </Text>
            </View>
            <ChevronRight size={20} color={colors.conventionsDark} />
          </Pressable>
        )}

        {/* Section Header: 4 Official NAPLAN Domains */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Year {state.year} Quest Path</Text>
          <Text style={styles.sectionHint}>Official NAPLAN test order</Text>
        </View>

        <View style={styles.domainGrid}>
          {OFFICIAL_TEST_ORDER.map((domain, idx) => {
            const info = DOMAIN_INFO[domain];
            const Icon = DOMAIN_ICONS[domain];
            const isWriting = domain === 'writing';
            const prof = !isWriting
              ? getDomainProficiency(state.domainStats[state.year][domain as QuizDomain])
              : null;

            return (
              <Pressable
                key={domain}
                onPress={() => {
                  triggerTap(state.hapticsEnabled);
                  if (isWriting) {
                    onNavigate('write');
                  } else {
                    onStartQuiz({
                      mode: 'adaptive',
                      domain: domain as QuizDomain,
                      year: state.year,
                      title: `Year ${state.year} ${info.shortName} Quest`,
                    });
                  }
                }}
                style={({ pressed }) => [
                  styles.domainCard,
                  { borderBottomColor: colors.borderStrong },
                  pressed && { transform: [{ translateY: 2 }], opacity: 0.95 },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Start ${info.name}`}
              >
                <View style={styles.domainTopRow}>
                  <View style={[styles.domainIconBox, { backgroundColor: info.lightBg }]}>
                    <Icon size={24} color={info.color} strokeWidth={2.3} />
                  </View>
                  <View style={styles.stepPill}>
                    <Text style={styles.stepPillText}>Step {idx + 1}</Text>
                  </View>
                </View>

                <Text style={styles.domainTitle}>{info.name}</Text>
                <Text style={styles.domainSub}>{info.subtitle}</Text>

                <View style={styles.domainFooter}>
                  {isWriting ? (
                    <View style={[styles.tagPill, { backgroundColor: colors.writingLight }]}>
                      <Text style={[styles.tagText, { color: colors.writingDark }]}>
                        {info.officialMinutes[state.year]} min studio
                      </Text>
                    </View>
                  ) : prof?.level ? (
                    <ProficiencyPill level={prof.level} compact />
                  ) : (
                    <View style={[styles.tagPill, { backgroundColor: info.lightBg }]}>
                      <Text style={[styles.tagText, { color: info.color }]}>
                        {getQuestionCount(state.year, domain as QuizDomain)} Qs · {info.officialMinutes[state.year]}m test
                      </Text>
                    </View>
                  )}
                  <ChevronRight size={18} color={colors.inkMuted} />
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Year-Specific Learning Material / Study Guides */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Year {state.year} Study Guides</Text>
          <Text style={styles.sectionHint}>Learn before you quiz</Text>
        </View>

        <View style={styles.guideList}>
          {guides.map((g) => {
            const info = DOMAIN_INFO[g.domain];
            return (
              <Pressable
                key={g.id}
                accessibilityRole="button"
                onPress={() => {
                  triggerTap(state.hapticsEnabled);
                  setActiveGuide(g);
                }}
                style={({ pressed }) => [
                  styles.guideCard,
                  pressed && { opacity: 0.9, transform: [{ translateY: 1 }] },
                ]}
              >
                <View style={[styles.guideIconBox, { backgroundColor: info.lightBg }]}>
                  <Lightbulb size={20} color={info.color} strokeWidth={2.3} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.guideMetaRow}>
                    <Text style={[styles.guideDomain, { color: info.color }]}>
                      {info.shortName}
                    </Text>
                    <Text style={styles.guideTime}>{g.readMinutes} min read</Text>
                  </View>
                  <Text style={styles.guideTitle}>{g.title}</Text>
                </View>
                <ChevronRight size={18} color={colors.inkMuted} />
              </Pressable>
            );
          })}
        </View>

        {/* Subtle reassurance footer */}
        <View style={styles.freeCard}>
          <Text style={styles.freeTitle}>Always Free · Kid-Safe · Offline Ready</Text>
          <Text style={styles.freeText}>
            100% original Australian English practice questions. No ads, no accounts, no tracking.
            {yearMistakes.length > 0 ? ' Keep revisiting tricky questions to grow stronger.' : ''}
          </Text>
        </View>
        </Animated.View>
      </View>

      {/* Interactive Study Guide Reader Modal */}
      <Modal
        visible={activeGuide !== null}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setActiveGuide(null)}
      >
        {activeGuide && (() => {
          const info = DOMAIN_INFO[activeGuide.domain];
          return (
            <View style={styles.guideModalWrap}>
              <View style={styles.guideModalHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.guideModalKicker, { color: info.color }]}>
                    Year {activeGuide.year} · {info.name}
                  </Text>
                  <Text style={styles.guideModalTitle}>{activeGuide.title}</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Close study guide"
                  onPress={() => setActiveGuide(null)}
                  style={styles.guideCloseBtn}
                >
                  <X size={21} color={colors.ink} />
                </Pressable>
              </View>

              <ScrollView contentContainerStyle={styles.guideModalScroll}>
                <SpeakButton
                  label="Listen to guide"
                  text={`${activeGuide.title}. ${activeGuide.summary} Key rules: ${activeGuide.keyRules.join('. ')}. Watch out: ${activeGuide.commonTrap}`}
                />
                <Text style={styles.guideSummary}>{activeGuide.summary}</Text>

                <View style={styles.guideSectionBox}>
                  <Text style={styles.guideSectionTitle}>Key Rules to Remember</Text>
                  {activeGuide.keyRules.map((rule, i) => (
                    <View key={i} style={styles.guideRuleRow}>
                      <View style={[styles.guideBullet, { backgroundColor: info.color }]} />
                      <Text style={styles.guideRuleText}>{rule}</Text>
                    </View>
                  ))}
                </View>

                <View style={[styles.guideExampleBox, { borderLeftColor: info.color, backgroundColor: info.lightBg }]}>
                  <Text style={[styles.guideExampleLabel, { color: info.darkColor }]}>
                    {activeGuide.example.label}
                  </Text>
                  <Text style={styles.guideExampleText}>{activeGuide.example.content}</Text>
                  {activeGuide.example.note ? (
                    <Text style={styles.guideExampleNote}>{activeGuide.example.note}</Text>
                  ) : null}
                </View>

                <View style={styles.guideTrapBox}>
                  <Text style={styles.guideTrapLabel}>Watch Out For This Trap</Text>
                  <Text style={styles.guideTrapText}>{activeGuide.commonTrap}</Text>
                </View>
              </ScrollView>

              <View style={styles.guideModalFooter}>
                <TactileButton
                  label={
                    activeGuide.domain === 'writing'
                      ? `Open Year ${activeGuide.year} Writing Studio`
                      : `Practise Year ${activeGuide.year} ${info.shortName}`
                  }
                  bg={info.color}
                  lipColor={info.darkColor}
                  fullWidth
                  size="lg"
                  onPress={() => {
                    const targetDomain = activeGuide.domain;
                    const yr = activeGuide.year;
                    setActiveGuide(null);
                    if (targetDomain === 'writing') {
                      onNavigate('write');
                    } else {
                      onStartQuiz({
                        mode: 'adaptive',
                        domain: targetDomain as QuizDomain,
                        year: yr,
                        title: `Year ${yr} ${info.shortName} Quest`,
                      });
                    }
                  }}
                />
              </View>
            </View>
          );
        })()}
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: colors.gold,
    backgroundColor: colors.bg,
  },
  brandName: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.teal,
    lineHeight: 24,
  },
  brandTag: {
    fontFamily: fonts.bodyBold,
    fontSize: 11.5,
    color: colors.inkMuted,
  },
  statsPills: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statText: {
    fontFamily: fonts.displaySemi,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  yearRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.lg,
  },
  yearChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  yearChipActive: {
    backgroundColor: colors.teal,
    borderColor: colors.tealDark,
    borderBottomWidth: 3,
  },
  yearChipText: {
    fontFamily: fonts.displaySemi,
    fontSize: 14,
    color: colors.inkSoft,
  },
  yearChipTextActive: {
    color: '#FFFFFF',
  },
  heroCard: {
    backgroundColor: colors.teal,
    borderRadius: radius.xl,
    padding: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderBottomWidth: 5,
    borderBottomColor: colors.tealDark,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  heroLeft: {
    flex: 1.35,
    paddingRight: 8,
  },
  heroRight: {
    flex: 0.9,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  mascotImg: {
    width: 132,
    height: 132,
    borderRadius: 24,
    backgroundColor: colors.bg,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: colors.goldLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginBottom: 8,
  },
  levelBadgeText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11.5,
    color: colors.goldText,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: '#FFFFFF',
    lineHeight: 30,
    marginBottom: 6,
  },
  heroSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
    marginBottom: 14,
  },
  heroActions: {
    alignItems: 'flex-start',
  },
  goalStrip: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  ringVal: {
    fontFamily: fonts.displaySemi,
    fontSize: 13,
    color: colors.ink,
    fontVariant: ['tabular-nums'],
  },
  goalInfo: {
    flex: 1,
  },
  goalTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 16,
    color: colors.ink,
    marginBottom: 2,
  },
  goalSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkMuted,
    marginBottom: 8,
  },
  xpTrack: {
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
  mistakeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.conventionsLight,
    borderWidth: 1.5,
    borderColor: '#F6CDD4',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  mistakeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mistakeTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.conventionsDark,
  },
  mistakeSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkSoft,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.ink,
  },
  sectionHint: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
  },
  domainGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: spacing.xl,
  },
  domainCard: {
    flexGrow: 1,
    flexBasis: '47%',
    minWidth: 250,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    padding: spacing.lg,
    ...shadows.card,
  },
  domainTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  domainIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPill: {
    backgroundColor: colors.bg,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepPillText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11,
    color: colors.inkMuted,
  },
  domainTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 17,
    color: colors.ink,
    marginBottom: 3,
  },
  domainSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkSoft,
    marginBottom: 12,
  },
  domainFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  tagText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11.5,
  },
  freeCard: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  freeTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 13.5,
    color: colors.tealDark,
    marginBottom: 3,
  },
  freeText: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 18,
  },
  switchToast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.tealLight,
    borderWidth: 1,
    borderColor: '#B5DFD9',
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginBottom: spacing.md,
  },
  switchToastText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.tealDark,
    textAlign: 'center',
  },
  yearProfileCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  yearProfileHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  yearProfileIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearProfileTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  yearHighlightPill: {
    backgroundColor: colors.goldLight,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  yearHighlightText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11,
    color: colors.goldText,
  },
  yearProfileDesc: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.inkSoft,
    lineHeight: 19,
    marginBottom: 10,
  },
  topicChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  topicChip: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  topicChipText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11.5,
    color: colors.inkSoft,
  },
  guideList: {
    gap: 9,
    marginBottom: spacing.xl,
  },
  guideCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 3,
    padding: 13,
    ...shadows.card,
  },
  guideIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  guideDomain: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  guideTime: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.inkMuted,
  },
  guideTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  guideModalWrap: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  guideModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  guideModalKicker: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  guideModalTitle: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.ink,
    lineHeight: 26,
  },
  guideCloseBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.bgElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideModalScroll: {
    padding: spacing.xl,
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    width: '100%',
    gap: 16,
  },
  guideSummary: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
  },
  guideSectionBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: 10,
  },
  guideSectionTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 16.5,
    color: colors.ink,
  },
  guideRuleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  guideBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 7,
  },
  guideRuleText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
  },
  guideExampleBox: {
    borderRadius: radius.lg,
    borderLeftWidth: 4,
    padding: spacing.lg,
    gap: 4,
  },
  guideExampleLabel: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  guideExampleText: {
    fontFamily: fonts.displaySemi,
    fontSize: 16,
    color: colors.ink,
    lineHeight: 23,
  },
  guideExampleNote: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.inkSoft,
    marginTop: 2,
  },
  guideTrapBox: {
    backgroundColor: colors.goldLight,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: '#F2D078',
    padding: spacing.lg,
    gap: 4,
  },
  guideTrapLabel: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    color: colors.goldText,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  guideTrapText: {
    fontFamily: fonts.bodySemi,
    fontSize: 14.5,
    color: colors.ink,
    lineHeight: 21,
  },
  guideModalFooter: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
  },
});
