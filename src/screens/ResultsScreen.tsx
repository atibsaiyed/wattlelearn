import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Award, RotateCcw, ShieldCheck, Star } from 'lucide-react-native';
import { AnsweredItem, ProficiencyLevel, QuizSessionConfig } from '../types';
import { BADGES } from '../data/badges';
import { PROFICIENCY_META } from '../data/naplanMeta';
import { colors, fonts, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from '../components/TactileButton';
import { ProficiencyPill } from '../components/ProficiencyPill';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { BadgeIcon } from '../components/BadgeIcon';
import { BotanicalBackdrop } from '../components/BotanicalBackdrop';
import { AnimatedMascot } from '../components/AnimatedMascot';
import { ProgressRing } from '../components/ProgressRing';
import { FadeSlideIn } from '../components/FadeSlideIn';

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

  // Animated XP count-up & accuracy ring sweep
  const [displayXp, setDisplayXp] = useState(0);
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 900;
    const timer = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayXp(Math.round(xpEarned * eased));
      setDisplayPct(Math.round(pct * eased));
      if (t >= 1) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [xpEarned, pct]);

  return (
    <View style={styles.screen}>
      <BotanicalBackdrop variant={celebrate ? 'gold' : 'cream'} height={280} />
      <ConfettiBurst active={celebrate} />

      <ScrollView
        style={{ flex: 1, zIndex: 2 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <FadeSlideIn delay={0}>
            <AnimatedMascot
              size={96}
              mood={celebrate ? 'celebrate' : 'idle'}
              ringColor={celebrate ? colors.gold : colors.teal}
              haloColor={celebrate ? 'rgba(240,165,0,0.2)' : 'rgba(13,122,110,0.14)'}
            />
          </FadeSlideIn>

          <FadeSlideIn delay={90} style={{ alignItems: 'center' }}>
            <Text style={styles.kicker}>{config.title}</Text>
            <Text style={styles.title}>
              {pct === 100
                ? 'Flawless run!'
                : pct >= 80
                ? 'Ripper effort!'
                : pct >= 60
                ? 'Awesome progress!'
                : 'Great warm-up!'}
            </Text>
          </FadeSlideIn>

          <FadeSlideIn delay={180} style={styles.scoreCard}>
            <View style={styles.ringRow}>
              <ProgressRing
                size={96}
                strokeWidth={10}
                progress={displayPct / 100}
                color={pct >= 80 ? colors.success : pct >= 60 ? colors.teal : colors.gold}
                trackColor={colors.bgElevated}
              >
                <Text style={styles.ringBig}>{displayPct}%</Text>
              </ProgressRing>

              <View style={styles.metricsCol}>
                <View style={styles.metricLine}>
                  <Text style={styles.metricLbl}>Correct answers</Text>
                  <Text style={styles.metricVal}>
                    {correct}/{total}
                  </Text>
                </View>
                <View style={styles.metricLine}>
                  <Text style={styles.metricLbl}>XP earned</Text>
                  <View style={styles.xpInline}>
                    <Star size={16} color={colors.goldDark} fill={colors.gold} />
                    <Text style={[styles.metricVal, { color: colors.goldText }]}>
                      +{displayXp} XP
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.profRow}>
              <Text style={styles.profLabel}>Practice Level (not an official score):</Text>
              <ProficiencyPill level={proficiency} />
              <Text style={styles.profDesc}>{meta.description}</Text>
            </View>
          </FadeSlideIn>

          {unlockedBadges.length > 0 && (
            <FadeSlideIn delay={300} style={styles.badgeBox}>
              <View style={styles.badgeHead}>
                <Award size={18} color={colors.goldText} />
                <Text style={styles.badgeHeadText}>New Badge Unlocked!</Text>
              </View>
              {unlockedBadges.map((b, i) => (
                <FadeSlideIn key={b.id} delay={360 + i * 110}>
                  <View style={styles.badgeRow}>
                    <View style={[styles.badgeIconCircle, { backgroundColor: b.bg }]}>
                      <BadgeIcon name={b.icon} color={b.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.badgeTitle}>{b.title}</Text>
                      <Text style={styles.badgeSub}>{b.description}</Text>
                    </View>
                  </View>
                </FadeSlideIn>
              ))}
            </FadeSlideIn>
          )}

          <FadeSlideIn delay={280} style={styles.actions}>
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
              label="Back to Quest Map"
              onPress={onDone}
              fullWidth
              size="lg"
            />
          </FadeSlideIn>

          <FadeSlideIn delay={400} style={styles.endSignoff}>
            <ShieldCheck size={14} color={colors.teal} />
            <Text style={styles.endSignoffText}>
              100% Free WattleLearn Quest — come back tomorrow to keep your streak alive!
            </Text>
          </FadeSlideIn>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 20,
    paddingBottom: 32,
  },
  inner: {
    width: '100%',
    maxWidth: 500,
    alignItems: 'center',
  },
  kicker: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    color: colors.tealDark,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginTop: 8,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 29,
    color: colors.ink,
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 12,
  },
  scoreCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: 12,
    ...shadows.floating,
  },
  ringRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  ringBig: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
  },
  metricsCol: {
    flex: 1,
    gap: 10,
  },
  metricLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricLbl: {
    fontFamily: fonts.bodyBold,
    fontSize: 13.5,
    color: colors.inkSoft,
  },
  metricVal: {
    fontFamily: fonts.displaySemi,
    fontSize: 19,
    color: colors.ink,
  },
  xpInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  profRow: {
    alignItems: 'center',
    paddingTop: 14,
    gap: 8,
  },
  profLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
  profDesc: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 19,
  },
  badgeBox: {
    width: '100%',
    backgroundColor: colors.goldLight,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: '#F2CF7E',
    padding: spacing.lg,
    marginBottom: 16,
    gap: 10,
  },
  badgeHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgeHeadText: {
    fontFamily: fonts.displaySemi,
    fontSize: 16,
    color: colors.goldText,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 12,
  },
  badgeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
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
    marginTop: 4,
  },
  endSignoff: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 18,
    paddingHorizontal: 12,
  },
  endSignoffText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
    textAlign: 'center',
    flexShrink: 1,
  },
});
