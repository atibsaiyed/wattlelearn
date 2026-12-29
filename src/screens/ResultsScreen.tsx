import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Award, RotateCcw, Star } from 'lucide-react-native';
import { AnsweredItem, ProficiencyLevel, QuizSessionConfig } from '../types';
import { BADGES } from '../data/badges';
import { PROFICIENCY_META } from '../data/naplanMeta';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from '../components/TactileButton';
import { ProficiencyPill } from '../components/ProficiencyPill';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { BadgeIcon } from '../components/BadgeIcon';

interface ResultsScreenProps {
  config: QuizSessionConfig;
  items: AnsweredItem[];
  xpEarned: number;
  proficiency: ProficiencyLevel;
  newlyUnlocked: string[];
  onDone: () => void;
  onRetryMissed: (missedIds: string[]) => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  config,
  items,
  xpEarned,
  proficiency,
  newlyUnlocked,
  onDone,
  onRetryMissed,
}) => {
  const correct = items.filter((i) => i.correct).length;
  const total = items.length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const missedIds = items.filter((i) => !i.correct).map((i) => i.questionId);
  const celebrate = pct >= 60;
  const meta = PROFICIENCY_META[proficiency];

  const unlockedBadges = BADGES.filter((b) => newlyUnlocked.includes(b.id));

  return (
    <View style={styles.screen}>
      <ConfettiBurst active={celebrate} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.inner}>
          <Image
            source={require('../../assets/roo-mascot.png')}
            style={styles.mascot}
            resizeMode="contain"
          />

          <Text style={styles.kicker}>{config.title}</Text>
          <Text style={styles.title}>
            {pct === 100
              ? 'Flawless run!'
              : pct >= 80
              ? 'Ripper effort!'
              : pct >= 60
              ? 'Awesome progress!'
              : 'Great practice!'}
          </Text>

          <View style={styles.scoreCard}>
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricVal}>
                  {correct}/{total}
                </Text>
                <Text style={styles.metricLbl}>Correct</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.metric}>
                <Text style={[styles.metricVal, { color: colors.teal }]}>{pct}%</Text>
                <Text style={styles.metricLbl}>Accuracy</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.metric}>
                <View style={styles.xpInline}>
                  <Star size={18} color={colors.goldDark} fill={colors.gold} />
                  <Text style={[styles.metricVal, { color: colors.goldText }]}>
                    +{xpEarned}
                  </Text>
                </View>
                <Text style={styles.metricLbl}>XP Earned</Text>
              </View>
            </View>

            <View style={styles.profRow}>
              <Text style={styles.profLabel}>Estimated NAPLAN Level:</Text>
              <ProficiencyPill level={proficiency} />
              <Text style={styles.profDesc}>{meta.description}</Text>
            </View>
          </View>

          {unlockedBadges.length > 0 && (
            <View style={styles.badgeBox}>
              <View style={styles.badgeHead}>
                <Award size={18} color={colors.goldText} />
                <Text style={styles.badgeHeadText}>New Badge Unlocked!</Text>
              </View>
              {unlockedBadges.map((b) => (
                <View key={b.id} style={styles.badgeRow}>
                  <View style={[styles.badgeIconCircle, { backgroundColor: b.bg }]}>
                    <BadgeIcon name={b.icon} color={b.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.badgeTitle}>{b.title}</Text>
                    <Text style={styles.badgeSub}>{b.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          <View style={styles.actions}>
            {missedIds.length > 0 && (
              <TactileButton
                label={`Review ${missedIds.length} Missed`}
                onPress={() => onRetryMissed(missedIds)}
                bg={colors.conventions}
                lipColor={colors.conventionsDark}
                icon={<RotateCcw size={17} color="#FFFFFF" />}
                fullWidth
                size="lg"
              />
            )}
            <TactileButton
              label="Back to Quest Home"
              onPress={onDone}
              fullWidth
              size="lg"
            />
          </View>
        </View>
      </ScrollView>
    </View>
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
    paddingVertical: spacing.xxxl,
  },
  inner: {
    width: '100%',
    maxWidth: 520,
    alignItems: 'center',
  },
  mascot: {
    width: 140,
    height: 140,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: colors.gold,
    backgroundColor: colors.bg,
    marginBottom: 14,
  },
  kicker: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12.5,
    color: colors.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.ink,
    marginBottom: 20,
  },
  scoreCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
  },
  metricVal: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
    fontVariant: ['tabular-nums'],
  },
  xpInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricLbl: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  profRow: {
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  profLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkSoft,
  },
  profDesc: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  badgeBox: {
    width: '100%',
    backgroundColor: colors.goldLight,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: '#F2D078',
    padding: spacing.lg,
    marginBottom: spacing.lg,
    gap: 10,
  },
  badgeHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badgeHeadText: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.goldText,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    padding: 10,
    borderRadius: radius.lg,
  },
  badgeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  badgeSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: colors.inkSoft,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
});
