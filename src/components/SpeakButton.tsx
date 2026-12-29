import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Volume2, Square } from 'lucide-react-native';
import { speakText, stopSpeaking } from '../utils/speech';
import { colors, fonts, radius } from '../theme/tokens';

interface SpeakButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  text,
  label = 'Read aloud',
  compact = false,
}) => {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (speaking) stopSpeaking();
    };
  }, [speaking]);

  useEffect(() => {
    // Stop when text changes (e.g. next question)
    setSpeaking(false);
    stopSpeaking();
  }, [text]);

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speakText(text, {
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={speaking ? 'Stop reading aloud' : label}
      onPress={handleToggle}
      style={({ pressed }) => [
        styles.btn,
        compact && styles.btnCompact,
        speaking && styles.btnActive,
        pressed && { opacity: 0.8 },
      ]}
    >
      {speaking ? (
        <Square size={12} color={colors.tealDark} fill={colors.tealDark} />
      ) : (
        <Volume2 size={14} color={colors.tealDark} strokeWidth={2.4} />
      )}
      <Text style={styles.text}>{speaking ? 'Stop' : label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.tealLight,
    borderWidth: 1.5,
    borderColor: '#B8E2DC',
    borderRadius: radius.pill,
    paddingHorizontal: 11,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  btnCompact: {
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  btnActive: {
    backgroundColor: '#C5EAE4',
    borderColor: colors.teal,
  },
  text: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    color: colors.tealDark,
  },
});
