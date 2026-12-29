import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  BookOpen,
  Calculator,
  Lock,
  Shuffle,
  SpellCheck2,
  Timer,
  Zap,
} from 'lucide-react-native';
import { useProgress } from '../store/storage';
import { DOMAIN_INFO } from '../data/naplanMeta';
import { getQuestionCount } from '../data';
import { QuizDomain, QuizSessionConfig } from '../types';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from '../components/TactileButton';
import { triggerTap } from '../utils/haptics';

interface PracticeScreenProps {
  onStartQuiz: (config: QuizSessionConfig) => void;
}

const DOMAIN_LIST: { id: QuizDomain; Icon: any }[] = [
  { id: 'reading', Icon: BookOpen },
  { id: 'conventions', Icon: SpellCheck2 },
  { id: 'numeracy', Icon: Calculator },
];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({ onStartQuiz }) => {
  const { state } = useProgress();
  const isUpper = state.year === 7 || state.year === 9;

  const launch = (config: QuizSessionConfig) => {
    triggerTap(state.hapticsEnabled);
    onStartQuiz(config);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.inner}>
        <Text style={styles.pageTitle}>Year {state.year} Practice Hub</Text>
        <Text style={styles.pageSub}>
          Choose a quick warm-up, an adaptive drill that adjusts to your level, or a timed NAPLAN simulation.
        </Text>

        {/* Timed Full Mini Mock Card */}
        <View style={styles.mockCard}>
          <View style={styles.mockBadgeRow}>
            <View style={styles.mockPill}>
              <Timer size={13} color={colors.goldText} />
              <Text style={styles.mockPillText}>TIMED SIMULATION</Text>
            </View>
            <Text style={styles.mockDuration}>12 min mini-mock</Text>
          </View>
          <Text style={styles.mockTitle}>Year {state.year} Mixed NAPLAN Mock</Text>
          <Text style={styles.mockSub}>
            Covers Reading, Conventions of Language, and Numeracy in official test order.
            {isUpper ? ' Numeracy starts Non-Calculator, then unlocks the on-screen calculator.' : ''}
          </Text>
          <TactileButton
            label="Launch Mini-Mock"
            onPress={() =>
              launch({
                mode: 'mock',
                domain: 'mixed',
                year: state.year,
                title: `Year ${state.year} Mini-Mock`,
                durationSeconds: 12 * 60,
              })
            }
            bg={colors.gold}
            lipColor={colors.goldDark}
            textColor={colors.ink}
            icon={<Zap size={17} color={colors.ink} fill={colors.ink} />}
          />
        </View>

        {/* Adaptive & Quick Drills per Domain */}
        <Text style={styles.sectionTitle}>Practice by Domain</Text>

        {DOMAIN_LIST.map(({ id, Icon }) => {
          const info = DOMAIN_INFO[id];
          const count = getQuestionCount(state.year, id);
          return (
            <View key={id} style={styles.domainCard}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: info.lightBg }]}>
                  <Icon size={24} color={info.color} strokeWidth={2.3} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{info.name}</Text>
                  <Text style={styles.cardMeta}>
                    {count} original questions · Official test: {info.officialMinutes[state.year]} min
                  </Text>
                </View>
              </View>

              <Text style={styles.cardNote}>{info.notes}</Text>

              {id === 'numeracy' && isUpper && (
                <View style={styles.calcNotice}>
                  <Lock size={14} color={colors.tealDark} />
                  <Text style={styles.calcNoticeText}>
                    Includes Non-Calculator section first, then Calculator-Allowed section
                  </Text>
                </View>
              )}

              <View style={styles.btnRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    launch({
                      mode: 'quick',
                      domain: id,
                      year: state.year,
                      title: `Year ${state.year} Quick ${info.shortName}`,
                    })
                  }
                  style={({ pressed }) => [
                    styles.secondaryBtn,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text numberOfLines={1} style={[styles.secondaryBtnText, { color: info.color }]}>
                    Quick Warm-up
                  </Text>
                </Pressable>
                <View style={{ flex: 1 }}>
                  <TactileButton
                    label="Adaptive Drill"
                    size="sm"
                    fullWidth
                    bg={info.color}
                    lipColor={info.darkColor}
                    style={{ height: 44 }}
                    onPress={() =>
                      launch({
                        mode: 'adaptive',
                        domain: id,
                        year: state.year,
                        title: `Year ${state.year} ${info.shortName} Adaptive`,
                      })
                    }
                  />
                </View>
              </View>
            </View>
          );
        })}

        {/* Random Shuffle Card */}
        <Pressable
          onPress={() =>
            launch({
              mode: 'quick',
              domain: 'mixed',
              year: state.year,
              title: `Year ${state.year} Lucky Dip`,
            })
          }
          style={({ pressed }) => [
            styles.shuffleCard,
            pressed && { opacity: 0.88 },
          ]}
        >
          <View style={styles.shuffleIcon}>
            <Shuffle size={22} color={colors.teal} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.shuffleTitle}>Lucky Dip Mix (8 questions)</Text>
            <Text style={styles.shuffleSub}>
              A surprise blend of spelling, stories, grammar, and maths!
            </Text>
          </View>
        </Pressable>
      </View>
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
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
  },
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
    lineHeight: 21,
    marginBottom: spacing.xl,
  },
  mockCard: {
    backgroundColor: colors.reading,
    borderRadius: radius.xl,
    padding: spacing.xl,
    borderBottomWidth: 5,
    borderBottomColor: colors.readingDark,
    marginBottom: spacing.xl,
    ...shadows.card,
  },
  mockBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  mockPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.goldLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  mockPillText: {
    fontFamily: fonts.bodyExtra,
    fontSize: 11,
    color: colors.goldText,
    letterSpacing: 0.4,
  },
  mockDuration: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.88)',
  },
  mockTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#FFFFFF',
    marginBottom: 6,
  },
  mockSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  domainCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 4,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 18,
    color: colors.ink,
  },
  cardMeta: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
  cardNote: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.inkSoft,
    lineHeight: 19,
    marginBottom: 12,
  },
  calcNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: colors.tealLight,
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 12,
  },
  calcNoticeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.tealDark,
    flex: 1,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  secondaryBtn: {
    flex: 1,
    height: 44,
    paddingHorizontal: 10,
    borderRadius: radius.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    borderBottomColor: colors.borderStrong,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontFamily: fonts.displaySemi,
    fontSize: 14,
    textAlign: 'center',
  },
  shuffleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.tealMid,
    padding: spacing.lg,
    marginTop: 4,
  },
  shuffleIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shuffleTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 16,
    color: colors.ink,
  },
  shuffleSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkSoft,
  },
});
