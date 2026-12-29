import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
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
  const [barWidth, setBarWidth] = useState(0);
  const activeIdx = Math.max(0, ITEMS.findIndex((i) => i.key === active));
  const slideX = useRef(new Animated.Value(0)).current;
  const popAnims = useRef(ITEMS.map(() => new Animated.Value(1))).current;

  const horizontalPad = 8;
  const innerWidth = Math.max(0, barWidth - horizontalPad * 2);
  const slotWidth = innerWidth > 0 ? innerWidth / ITEMS.length : 0;

  useEffect(() => {
    if (slotWidth <= 0) return;
    Animated.spring(slideX, {
      toValue: activeIdx * slotWidth,
      speed: 22,
      bounciness: 6,
      useNativeDriver: true,
    }).start();

    Animated.sequence([
      Animated.spring(popAnims[activeIdx], {
        toValue: 1.18,
        speed: 40,
        bounciness: 10,
        useNativeDriver: true,
      }),
      Animated.spring(popAnims[activeIdx], {
        toValue: 1,
        speed: 28,
        bounciness: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [activeIdx, slotWidth, slideX, popAnims]);

  const onLayout = (e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  };

  return (
    <View style={styles.outer} pointerEvents="box-none">
      <View style={styles.shell} onLayout={onLayout}>
        {/* Animated sliding pill indicator */}
        {slotWidth > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.indicator,
              {
                width: slotWidth - 6,
                left: horizontalPad + 3,
                transform: [{ translateX: slideX }],
              },
            ]}
          />
        )}

        {ITEMS.map(({ key, label, Icon }, idx) => {
          const isActive = active === key;
          return (
            <Pressable
              key={key}
              onPress={() => onSelect(key)}
              style={({ pressed }) => [
                styles.item,
                pressed && { opacity: 0.78 },
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={label}
            >
              <Animated.View
                style={[
                  styles.iconBox,
                  { transform: [{ scale: popAnims[idx] }] },
                ]}
              >
                <Icon
                  size={20}
                  color={isActive ? colors.tealDark : colors.inkMuted}
                  strokeWidth={isActive ? 2.6 : 2}
                />
                {key === 'progress' && mistakeCount > 0 && (
                  <View style={styles.dot} />
                )}
              </Animated.View>
              <Text
                numberOfLines={1}
                style={[styles.label, isActive && styles.labelActive]}
              >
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
    backgroundColor: 'transparent',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 8,
  },
  shell: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH - 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 253, 249, 0.96)',
    borderRadius: radius.xl + 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 8,
    paddingVertical: 7,
    position: 'relative',
    ...shadows.floating,
  },
  indicator: {
    position: 'absolute',
    top: 6,
    bottom: 6,
    borderRadius: radius.lg + 2,
    backgroundColor: colors.tealLight,
    borderWidth: 1,
    borderColor: '#C2E6DF',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    zIndex: 1,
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
    fontSize: 10.5,
    color: colors.inkMuted,
    marginTop: 2,
  },
  labelActive: {
    color: colors.tealDark,
    fontFamily: fonts.bodyExtra,
  },
});
