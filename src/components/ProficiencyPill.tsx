import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProficiencyLevel } from '../types';
import { PROFICIENCY_META } from '../data/naplanMeta';
import { fonts, radius } from '../theme/tokens';

interface ProficiencyPillProps {
  level: ProficiencyLevel;
  compact?: boolean;
}

export const ProficiencyPill: React.FC<ProficiencyPillProps> = ({ level, compact = false }) => {
  const meta = PROFICIENCY_META[level];
  return (
    <View style={[styles.pill, { backgroundColor: meta.bg }]}>
      <View style={[styles.dot, { backgroundColor: meta.color }]} />
      <Text style={[styles.text, { color: meta.color }]} numberOfLines={1}>
        {compact ? meta.shortLabel : meta.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  text: {
    fontFamily: fonts.bodyExtra,
    fontSize: 12,
    letterSpacing: 0.2,
  },
});
