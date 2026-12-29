import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Compass, Flame, RotateCcw, Star, Target, Trophy } from 'lucide-react-native';
import { useProgress } from '../store/storage';
import { DOMAIN_INFO, PROFICIENCY_META, getXpLevel } from '../data/naplanMeta';
import { ALL_QUESTIONS } from '../data';
import { BADGES } from '../data/badges';
import {
  getDomainProficiency,
  getOverallYearAccuracy,
  getYearTopicInsights,
} from '../store/progress';
import { QuizDomain, QuizSessionConfig } from '../types';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows, spacing } from '../theme/tokens';
import { ProficiencyPill } from '../components/ProficiencyPill';
import { BadgeIcon } from '../components/BadgeIcon';

interface ProgressScreenProps {
  onStartQuiz: (config: QuizSessionConfig) => void;
}

const QUIZ_DOMAINS: QuizDomain[] = ['reading', 'conventions', 'numeracy'];

export const ProgressScreen: React.FC<ProgressScreenProps> = ({ onStartQuiz }) => {
  const { state } = useProgress();
  const lvl = getXpLevel(state.xp);
  const overall = getOverallYearAccuracy(state, state.year);
  const insights = getYearTopicInsights(state, state.year, ALL_QUESTIONS);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.inner}>
        <Text style={styles.pageTitle}>Your Progress</Text>
        <Text style={styles.pageSub}>
          Year {state.year} mastery mapped to NAPLAN’s 4 official proficiency levels.
        </Text>

        {/* XP / Streak Hero Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Star size={20} color={colors.goldDark} fill={colors.gold} />
              <Text style={styles.statVal}>{state.xp}</Text>
              <Text style={styles.statLbl}>Total XP</Text>
            </View>
            <View style={styles.statBox}>
              <Flame size={20} color={colors.writing} fill={state.streak > 0 ? colors.writing : 'transparent'} />
              <Text style={styles.statVal}>{state.streak}d</Text>
              <Text style={styles.statLbl}>Streak</Text>
            </View>
            <View style={styles.statBox}>
              <Trophy size={20} color={colors.teal} />
              <Text style={styles.statVal}>{overall.pct}%</Text>
              <Text style={styles.statLbl}>Y{state.year} Acc.</Text>
            </View>
          </View>

          <View style={styles.lvlBarWrap}>
            <View style={styles.lvlLabels}>
              <Text style={styles.lvlTitle}>
                Level {lvl.current.level}: {lvl.current.title}
              </Text>
              <Text style={styles.lvlNext}>
                {Math.max(0, lvl.next.minXp - state.xp)} XP to Lv.{lvl.next.level}
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.round(lvl.progress * 100)}%` }]} />
            </View>
          </View>
        </View>

        {/* Actionable Parent & Student Calm Focus Plan */}
        <Text style={styles.sectionTitle}>Calm Weekly Focus Plan</Text>
        <View style={styles.planCard}>
          {(insights.strengths.length > 0 || insights.focusTopics.length > 0) && (
            <View style={styles.insightCols}>
              {insights.strengths.length > 0 && (
                <View style={styles.insightBoxGood}>
                  <View style={styles.insightHead}>
                    <CheckCircle2 size={15} color={colors.successDark} />
                    <Text style={[styles.insightHeadTxt, { color: colors.successDark }]}>
                      Top Strengths
                    </Text>
                  </View>
                  {insights.strengths.map((s) => (
                    <Text key={`${s.domain}-${s.topic}`} style={styles.insightItem}>
                      • {s.topic} ({DOMAIN_INFO[s.domain].shortName})
                    </Text>
                  ))}
                </View>
              )}

              {insights.focusTopics.length > 0 && (
                <View style={styles.insightBoxFocus}>
                  <View style={styles.insightHead}>
                    <Target size={15} color={colors.conventionsDark} />
                    <Text style={[styles.insightHeadTxt, { color: colors.conventionsDark }]}>
                      Focus This Week
                    </Text>
                  </View>
                  {insights.focusTopics.map((f) => (
                    <Pressable
                      key={`${f.domain}-${f.topic}`}
                      accessibilityRole="button"
                      onPress={() =>
                        onStartQuiz({
                          mode: 'mistakes',
                          domain: f.domain,
                          year: state.year,
                          title: `Practise ${f.topic}`,
                          questionIds: f.questionIds,
                        })
                      }
                      style={styles.focusChip}
                    >
                      <Text style={styles.focusChipTxt}>
                        {f.topic} · Tap to practise →
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          )}

          <View style={styles.planSteps}>
            {insights.weeklyPlan.map((step, i) => (
              <View key={i} style={styles.planStepRow}>
                <View style={styles.planStepNum}>
                  <Text style={styles.planStepNumTxt}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.planStepTitle}>{step.title}</Text>
                  <Text style={styles.planStepDetail}>{step.detail}</Text>
                </View>
                <Compass size={16} color={colors.teal} />
              </View>
            ))}
          </View>
        </View>

        {/* Review Mistakes Deck */}
        {state.mistakeIds.length > 0 && (
          <Pressable
            onPress={() =>
              onStartQuiz({
                mode: 'mistakes',
                domain: 'mixed',
                year: state.year,
                title: `Mistake Review (${state.mistakeIds.length})`,
                questionIds: state.mistakeIds.slice(0, 10),
              })
            }
            style={styles.reviewCard}
          >
            <View style={styles.reviewIcon}>
              <RotateCcw size={20} color={colors.conventions} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.reviewTitle}>
                {state.mistakeIds.length} question{state.mistakeIds.length > 1 ? 's' : ''} ready to review
              </Text>
              <Text style={styles.reviewSub}>Tap to turn tricky ones into mastery XP!</Text>
            </View>
          </Pressable>
        )}

        {/* Domain Proficiency Breakdown */}
        <Text style={styles.sectionTitle}>Year {state.year} Proficiency Estimate</Text>
        <View style={styles.domainList}>
          {QUIZ_DOMAINS.map((d) => {
            const info = DOMAIN_INFO[d];
            const stats = state.domainStats[state.year][d];
            const prof = getDomainProficiency(stats);
            return (
              <View key={d} style={styles.domainCard}>
                <View style={styles.domainHead}>
                  <Text style={styles.domainName}>{info.name}</Text>
                  {prof.level ? (
                    <ProficiencyPill level={prof.level} />
                  ) : (
                    <Text style={styles.notStarted}>Not started</Text>
                  )}
                </View>
                <View style={styles.track}>
                  <View
                    style={[
                      styles.fill,
                      {
                        width: `${stats.answered > 0 ? Math.max(6, prof.pct) : 0}%`,
                        backgroundColor: info.color,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.domainMeta}>
                  {stats.answered > 0
                    ? `${stats.correct} / ${stats.answered} correct (${prof.pct}% weighted) · ${PROFICIENCY_META[prof.level!].shortLabel}`
                    : 'Complete a quest to unlock your proficiency estimate'}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Badges Shelf */}
        <Text style={styles.sectionTitle}>
          Badges ({state.earnedBadgeIds.length} / {BADGES.length})
        </Text>
        <View style={styles.badgeGrid}>
          {BADGES.map((b) => {
            const unlocked = state.earnedBadgeIds.includes(b.id);
            return (
              <View
                key={b.id}
                style={[styles.badgeCard, !unlocked && styles.badgeLocked]}
              >
                <View
                  style={[
                    styles.badgeIcon,
                    { backgroundColor: unlocked ? b.bg : colors.bgElevated },
                  ]}
                >
                  <BadgeIcon
                    name={b.icon}
                    color={unlocked ? b.color : colors.inkMuted}
                    size={22}
                  />
                </View>
                <Text
                  style={[styles.badgeTitle, !unlocked && { color: colors.inkMuted }]}
                  numberOfLines={1}
                >
                  {b.title}
                </Text>
                <Text style={styles.badgeDesc} numberOfLines={2}>
                  {b.description}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Recent Activity */}
        {state.recentSessions.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>
              Recent Quests
            </Text>
            {state.recentSessions.slice(0, 6).map((s) => (
              <View key={s.id} style={styles.sessionRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sessionTitle}>{s.title}</Text>
                  <Text style={styles.sessionMeta}>
                    {s.correct}/{s.total} correct · +{s.xpEarned} XP
                  </Text>
                </View>
                <ProficiencyPill level={s.proficiency} compact />
              </View>
            ))}
          </>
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
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  statsRow: { flexDirection: 'row', marginBottom: 16 },
  statBox: { flex: 1, alignItems: 'center', gap: 3 },
  statVal: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.ink,
    fontVariant: ['tabular-nums'],
  },
  statLbl: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
  },
  lvlBarWrap: {
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    padding: 12,
  },
  lvlLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  lvlTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 14,
    color: colors.ink,
  },
  lvlNext: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
  reviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.conventionsLight,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: '#F3C5CD',
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  reviewIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.conventionsDark,
  },
  reviewSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkSoft,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  domainList: { gap: 10, marginBottom: spacing.xl },
  domainCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  domainHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  domainName: {
    fontFamily: fonts.displaySemi,
    fontSize: 15.5,
    color: colors.ink,
  },
  notStarted: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
  },
  domainMeta: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkMuted,
    marginTop: 7,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badgeCard: {
    flexGrow: 1,
    flexBasis: '30%',
    minWidth: 140,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
  },
  badgeLocked: {
    opacity: 0.6,
    borderStyle: 'dashed',
  },
  badgeIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  badgeTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 13.5,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: 2,
  },
  badgeDesc: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    color: colors.inkMuted,
    textAlign: 'center',
    lineHeight: 15,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 8,
  },
  sessionTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 14.5,
    color: colors.ink,
  },
  sessionMeta: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
  planCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: 12,
    ...shadows.card,
  },
  insightCols: {
    gap: 10,
  },
  insightBoxGood: {
    backgroundColor: colors.successLight,
    borderRadius: radius.lg,
    padding: 12,
    gap: 4,
  },
  insightBoxFocus: {
    backgroundColor: colors.conventionsLight,
    borderRadius: radius.lg,
    padding: 12,
    gap: 6,
  },
  insightHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  insightHeadTxt: {
    fontFamily: fonts.displaySemi,
    fontSize: 13.5,
  },
  insightItem: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.ink,
  },
  focusChip: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#F3C5CD',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  focusChipTxt: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.conventionsDark,
  },
  planSteps: {
    gap: 10,
  },
  planStepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    padding: 11,
  },
  planStepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planStepNumTxt: {
    fontFamily: fonts.displaySemi,
    fontSize: 13,
    color: colors.tealDark,
  },
  planStepTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 14,
    color: colors.ink,
  },
  planStepDetail: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.inkSoft,
    lineHeight: 17,
  },
});
