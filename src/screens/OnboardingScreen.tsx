import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ArrowRight, ShieldCheck } from 'lucide-react-native';
import { YEAR_LEVELS } from '../data/naplanMeta';
import { YearLevel } from '../types';
import { colors, fonts, radius, shadows, spacing } from '../theme/tokens';
import { TactileButton } from '../components/TactileButton';

interface OnboardingScreenProps {
  onComplete: (year: YearLevel, name: string) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [year, setYear] = useState<YearLevel>(5);
  const [name, setName] = useState('');

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.inner}>
        <Image
          source={require('../../assets/roo-mascot.png')}
          style={styles.mascot}
          resizeMode="contain"
          accessibilityLabel="WattleLearn mascot waving hello"
        />

        <Text style={styles.title}>Welcome to WattleLearn!</Text>
        <Text style={styles.subtitle}>
          A free, friendly NAPLAN quest for Australian students — packed with stories, puzzles, spelling challenges, and maths adventures.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Which year level are you preparing for?</Text>
          <View style={styles.yearGrid}>
            {YEAR_LEVELS.map((y) => {
              const active = year === y;
              return (
                <Pressable
                  key={y}
                  onPress={() => setYear(y)}
                  style={[styles.yearBtn, active && styles.yearBtnActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={[styles.yearTitle, active && { color: '#FFFFFF' }]}>
                    Year {y}
                  </Text>
                  <Text
                    style={[
                      styles.yearSub,
                      active && { color: 'rgba(255,255,255,0.88)' },
                    ]}
                  >
                    {y === 3
                      ? 'Ages 8–9'
                      : y === 5
                      ? 'Ages 10–11'
                      : y === 7
                      ? 'Ages 12–13'
                      : 'Ages 14–15'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.label, { marginTop: 18 }]}>
            Optional first name or nickname
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Maya (stays on this device)"
            placeholderTextColor={colors.inkMuted}
            style={styles.input}
            maxLength={24}
          />
        </View>

        <TactileButton
          label="Start My NAPLAN Quest"
          onPress={() => onComplete(year, name)}
          bg={colors.gold}
          lipColor={colors.goldDark}
          textColor={colors.ink}
          icon={<ArrowRight size={19} color={colors.ink} />}
          fullWidth
          size="lg"
          testID="onboarding-start-btn"
        />

        <View style={styles.privacyRow}>
          <ShieldCheck size={15} color={colors.teal} />
          <Text style={styles.privacyText}>
            100% Free · Zero Ads · Zero Sign-Up · Offline Friendly
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  inner: {
    width: '100%',
    maxWidth: 460,
    alignItems: 'center',
  },
  mascot: {
    width: 128,
    height: 128,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: colors.gold,
    backgroundColor: colors.bg,
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.tealDark,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontFamily: fonts.bodySemi,
    fontSize: 14.5,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: spacing.lg,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  label: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
    marginBottom: 10,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  yearBtn: {
    flexBasis: '47%',
    flexGrow: 1,
    paddingVertical: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.bg,
    borderWidth: 2,
    borderColor: colors.border,
    borderBottomWidth: 4,
    alignItems: 'center',
  },
  yearBtnActive: {
    backgroundColor: colors.teal,
    borderColor: colors.tealDark,
  },
  yearTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 18,
    color: colors.ink,
  },
  yearSub: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.inkMuted,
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
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
  },
  privacyText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
  },
});
