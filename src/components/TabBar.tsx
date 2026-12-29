import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Home, Compass, Feather, Trophy, ShieldCheck } from 'lucide-react-native';
import { TabRoute } from '../types';
import { colors, fonts, MAX_CONTENT_WIDTH, radius, shadows } from '../theme/tokens';

interface TabBarProps {
  active: TabRoute;
  onSelect: (tab: TabRoute) => void;
  mistakeCount?: number;
}

const ITEMS: { key: TabRoute; label: string; Icon: any }[] = [
  { key: 'home', label: 'Quest', Icon: Home },
  { key: 'practice', label: 'Practice', Icon: Compass },
  { key: 'write', label: 'Write', Icon: Feather },
  { key: 'progress', label: 'Progress', Icon: Trophy },
  { key: 'parents', label: 'Parents', Icon: ShieldCheck },
];

export const TabBar: React.FC<TabBarProps> = ({ active, onSelect, mistakeCount = 0 }) => {
  return (
    <View style={styles.outer}>
      <View style={styles.bar}>
        {ITEMS.map(({ key, label, Icon }) => {
          const isActive = active === key;
          return (
            <Pressable
              key={key}
              onPress={() => onSelect(key)}
              style={({ pressed }) => [
                styles.item,
                isActive && styles.itemActive,
                pressed && { opacity: 0.75 },
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={label}
            >
              <View style={styles.iconBox}>
                <Icon
                  size={21}
                  color={isActive ? colors.teal : colors.inkMuted}
                  strokeWidth={isActive ? 2.6 : 2}
                />
                {key === 'progress' && mistakeCount > 0 && (
                  <View style={styles.dot} />
                )}
              </View>
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    ...shadows.card,
  },
  bar: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: radius.md,
  },
  itemActive: {
    backgroundColor: colors.tealLight,
  },
  iconBox: {
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    right: -4,
    top: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.conventions,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.inkMuted,
    marginTop: 2,
  },
  labelActive: {
    color: colors.teal,
    fontFamily: fonts.bodyExtra,
  },
});
