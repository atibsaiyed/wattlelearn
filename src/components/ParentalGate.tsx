import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { colors, fonts, radius, shadows } from '../theme/tokens';
import { TactileButton } from './TactileButton';

interface ParentalGateProps {
  onUnlocked: () => void;
}

export const ParentalGate: React.FC<ParentalGateProps> = ({ onUnlocked }) => {
  const challenge = useMemo(() => {
    const a = 12 + Math.floor(Math.random() * 14);
    const b = 6 + Math.floor(Math.random() * 9);
    return { a, b, answer: a + b };
  }, []);

  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleCheck = () => {
    if (Number(input.trim()) === challenge.answer) {
      setError('');
      onUnlocked();
    } else {
      setError('Not quite—ask a parent or carer to check the sum.');
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <ShieldCheck size={30} color={colors.teal} />
      </View>
      <Text style={styles.title}>Grown-Ups Only</Text>
      <Text style={styles.subtitle}>
        To protect younger learners (Apple Kids & Google Play Families friendly), please solve this quick question to open Parent Controls.
      </Text>
      <View style={styles.sumBox}>
        <Text style={styles.sumText}>
          {challenge.a} + {challenge.b} = ?
        </Text>
      </View>
      <TextInput
        value={input}
        onChangeText={(t) => {
          setInput(t);
          if (error) setError('');
        }}
        keyboardType="number-pad"
        placeholder="Enter answer"
        placeholderTextColor={colors.inkMuted}
        style={styles.input}
        onSubmitEditing={handleCheck}
        accessibilityLabel="Parental gate answer input"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TactileButton label="Unlock Parent Corner" onPress={handleCheck} fullWidth size="lg" />
      <Pressable onPress={() => setInput(String(challenge.answer))} style={styles.hintWrap}>
        <Text style={styles.hintText}>
          Parent tip: zero ads, zero tracking, 100% offline local storage.
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
    ...shadows.card,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
    marginBottom: 6,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 18,
  },
  sumBox: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginBottom: 14,
  },
  sumText: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
    fontVariant: ['tabular-nums'],
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: 12,
    backgroundColor: colors.surfaceWarm,
  },
  error: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.error,
    marginBottom: 10,
    textAlign: 'center',
  },
  hintWrap: {
    marginTop: 14,
  },
  hintText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkMuted,
    textAlign: 'center',
  },
});
