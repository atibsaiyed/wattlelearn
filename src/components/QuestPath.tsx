import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import {
  BookOpen,
  Calculator,
  Check,
  Feather,
  SpellCheck2,
  Trophy,
} from 'lucide-react-native';
import { DOMAIN_INFO } from '../data/naplanMeta';
import { getQuestionCount } from '../data';
import { getDomainProficiency } from '../store/progress';
import { Domain, ProgressState, QuizDomain, QuizSessionConfig, TabRoute } from '../types';
import { colors, fonts, radius, shadows } from '../theme/tokens';
import { triggerTap } from '../utils/haptics';

interface QuestPathProps {
  state: ProgressState;
  onStartQuiz: (config: QuizSessionConfig) => void;
  onNavigate: (tab: TabRoute) => void;
}

interface NodeSpec {
  id: string;
  label: string;
  subtitle: string;
  color: string;
  dark: string;
  side: 'left' | 'right' | 'center';
  Icon: any;
  completed: boolean;
  onPress: () => void;
}

/**
 * Fully responsive winding Quest Trail using official NAPLAN test order.
 * Dynamically adapts node spacing and label widths from 320px phones up to tablets.
 */
export const QuestPath: React.FC<QuestPathProps> = ({
  state,
  onStartQuiz,
  onNavigate,
}) => {
  const [containerW, setContainerW] = useState(320);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1000,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setContainerW(w);
  };

  const stats = state.domainStats[state.year];
  const hasDraft = state.writingDrafts.some((d) => d.year === state.year);

  const isDomainDone = (d: Domain) => {
    if (d === 'writing') return hasDraft;
    return stats[d as QuizDomain].answered >= 3;
  };

  const nodes: NodeSpec[] = [
    {
      id: 'writing',
      label: 'Writing Studio',
      subtitle: `${DOMAIN_INFO.writing.officialMinutes[state.year]} min · ${
        state.year === 3
          ? 'Paper mode'
          : state.year === 5
          ? 'Digital / 2028 Paper'
          : 'Narrative & Persuasive'
      }`,
      color: colors.writing,
      dark: colors.writingDark,
      side: 'left',
      Icon: Feather,
      completed: isDomainDone('writing'),
      onPress: () => {
        triggerTap(state.hapticsEnabled);
        onNavigate('write');
      },
    },
    {
      id: 'reading',
      label: 'Reading',
      subtitle: `${getQuestionCount(state.year, 'reading')} Qs · Stories & inference`,
      color: colors.reading,
      dark: colors.readingDark,
      side: 'right',
      Icon: BookOpen,
      completed: isDomainDone('reading'),
      onPress: () => {
        triggerTap(state.hapticsEnabled);
        onStartQuiz({
          mode: 'adaptive',
          domain: 'reading',
          year: state.year,
          title: `Year ${state.year} Reading Quest`,
        });
      },
    },
    {
      id: 'conventions',
      label: 'Language',
      subtitle: `${getQuestionCount(state.year, 'conventions')} Qs · Spelling & grammar`,
      color: colors.conventions,
      dark: colors.conventionsDark,
      side: 'left',
      Icon: SpellCheck2,
      completed: isDomainDone('conventions'),
      onPress: () => {
        triggerTap(state.hapticsEnabled);
        onStartQuiz({
          mode: 'adaptive',
          domain: 'conventions',
          year: state.year,
          title: `Year ${state.year} Language Quest`,
        });
      },
    },
    {
      id: 'numeracy',
      label: 'Numeracy',
      subtitle: `${getQuestionCount(state.year, 'numeracy')} Qs · ${
        state.year >= 7 ? 'Non-Calc → Calc' : 'Visual & number skills'
      }`,
      color: colors.numeracy,
      dark: colors.numeracyDark,
      side: 'right',
      Icon: Calculator,
      completed: isDomainDone('numeracy'),
      onPress: () => {
        triggerTap(state.hapticsEnabled);
        onStartQuiz({
          mode: 'adaptive',
          domain: 'numeracy',
          year: state.year,
          title: `Year ${state.year} Numeracy Quest`,
        });
      },
    },
    {
      id: 'mock',
      label: 'Mini-Mock Finale',
      subtitle: `12 min · Year ${state.year} mixed check`,
      color: colors.gold,
      dark: colors.goldDark,
      side: 'center',
      Icon: Trophy,
      completed: state.recentSessions.some((h) => h.mode === 'mock' && h.year === state.year),
      onPress: () => {
        triggerTap(state.hapticsEnabled);
        onStartQuiz({
          mode: 'mock',
          domain: 'mixed',
          year: state.year,
          title: `Year ${state.year} Mini-Mock`,
          durationSeconds: 12 * 60,
        });
      },
    },
  ];

  const activeIndex = nodes.findIndex((n) => !n.completed);
  const effectiveActive = activeIndex === -1 ? nodes.length - 1 : activeIndex;

  // Responsive trail geometry — guarantees clean margins on 320px–780px viewports
  const rowH = 92;
  const svgW = Math.max(260, containerW);
  const leftX = Math.max(48, Math.round(svgW * 0.22));
  const rightX = svgW - leftX;
  const midX = svgW / 2;

  const points = nodes.map((n, i) => ({
    x: n.side === 'left' ? leftX : n.side === 'right' ? rightX : midX,
    y: i * rowH + rowH / 2,
  }));

  const pathD = points
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = points[i - 1];
      const cy = (prev.y + pt.y) / 2;
      return `C ${prev.x} ${cy}, ${pt.x} ${cy}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  return (
    <View style={styles.wrap} onLayout={onLayout}>
      <Svg
        style={[styles.trailSvg, { width: svgW, height: nodes.length * rowH }]}
        pointerEvents="none"
      >
        <Path
          d={pathD}
          fill="none"
          stroke={colors.borderStrong}
          strokeWidth={5}
          strokeDasharray="9 9"
          strokeLinecap="round"
        />
      </Svg>

      {nodes.map((node, idx) => {
        const isCurrent = idx === effectiveActive;
        const Icon = node.Icon;

        if (node.side === 'center') {
          return (
            <View key={node.id} style={[styles.rowCenter, { height: rowH + 46 }]}>
              <View style={styles.nodeWrapper}>
                {isCurrent && (
                  <Animated.View
                    pointerEvents="none"
                    style={[
                      styles.pulseRing,
                      {
                        borderColor: node.color,
                        opacity: pulse.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.55, 0],
                        }),
                        transform: [
                          {
                            scale: pulse.interpolate({
                              inputRange: [0, 1],
                              outputRange: [1, 1.45],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                )}
                <Pressable
                  onPress={node.onPress}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${node.label}`}
                  style={({ pressed }) => [
                    styles.nodeOuter,
                    pressed && { transform: [{ translateY: 3 }] },
                  ]}
                >
                  <View style={[styles.nodeLip, { backgroundColor: node.dark }]} />
                  <View style={[styles.nodeFace, { backgroundColor: node.color }]}>
                    <Icon size={26} color={colors.ink} strokeWidth={2.4} />
                  </View>
                  {node.completed && (
                    <View style={styles.doneBadge}>
                      <Check size={12} color="#FFFFFF" strokeWidth={3.2} />
                    </View>
                  )}
                </Pressable>
              </View>

              <Pressable
                onPress={node.onPress}
                style={[
                  styles.centerPill,
                  isCurrent && { borderColor: node.color, backgroundColor: '#FFFFFF' },
                ]}
              >
                {isCurrent && (
                  <Text style={[styles.upNext, { color: node.dark }]}>FINALE</Text>
                )}
                <Text style={styles.nodeTitle}>{node.label}</Text>
                <Text style={styles.nodeSub}>{node.subtitle}</Text>
              </Pressable>
            </View>
          );
        }

        const isLeft = node.side === 'left';
        const nodeNode = (
          <View style={[styles.nodeSlot, isLeft ? { marginLeft: Math.max(0, leftX - 34) } : { marginRight: Math.max(0, svgW - rightX - 34) }]}>
            {isCurrent && (
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.pulseRing,
                  {
                    borderColor: node.color,
                    opacity: pulse.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.55, 0],
                    }),
                    transform: [
                      {
                        scale: pulse.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 1.45],
                        }),
                      },
                    ],
                  },
                ]}
              />
            )}
            <Pressable
              onPress={node.onPress}
              accessibilityRole="button"
              accessibilityLabel={`Open ${node.label}`}
              style={({ pressed }) => [
                styles.nodeOuter,
                pressed && { transform: [{ translateY: 3 }] },
              ]}
            >
              <View style={[styles.nodeLip, { backgroundColor: node.dark }]} />
              <View style={[styles.nodeFace, { backgroundColor: node.color }]}>
                <Icon size={25} color="#FFFFFF" strokeWidth={2.4} />
              </View>
              {node.completed && (
                <View style={styles.doneBadge}>
                  <Check size={12} color="#FFFFFF" strokeWidth={3.2} />
                </View>
              )}
            </Pressable>
          </View>
        );

        const labelNode = (
          <Pressable
            onPress={node.onPress}
            style={[
              styles.flexLabelPill,
              isLeft ? { marginRight: 10 } : { marginLeft: 10, alignItems: 'flex-end' },
              isCurrent && { borderColor: node.color, backgroundColor: '#FFFFFF' },
            ]}
          >
            {isCurrent && (
              <Text style={[styles.upNext, { color: node.dark }]}>NEXT UP</Text>
            )}
            <Text style={styles.nodeTitle} numberOfLines={1}>
              {node.label}
            </Text>
            <Text
              style={[styles.nodeSub, !isLeft && { textAlign: 'right' }]}
              numberOfLines={2}
            >
              {node.subtitle}
            </Text>
          </Pressable>
        );

        return (
          <View key={node.id} style={[styles.rowFlex, { height: rowH }]}>
            {isLeft ? (
              <>
                {nodeNode}
                {labelNode}
              </>
            ) : (
              <>
                {labelNode}
                {nodeNode}
              </>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    position: 'relative',
  },
  trailSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  rowFlex: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowCenter: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingTop: 6,
  },
  nodeSlot: {
    width: 68,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  nodeWrapper: {
    width: 68,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3.5,
  },
  nodeOuter: {
    width: 66,
    height: 68,
    position: 'relative',
  },
  nodeLip: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 6,
    bottom: 0,
    borderRadius: 33,
  },
  nodeFace: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 62,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  doneBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexLabelPill: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    ...shadows.card,
  },
  centerPill: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 18,
    paddingVertical: 8,
    alignItems: 'center',
    ...shadows.card,
  },
  upNext: {
    fontFamily: fonts.bodyExtra,
    fontSize: 9.5,
    letterSpacing: 0.8,
    marginBottom: 1,
  },
  nodeTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 15,
    color: colors.ink,
  },
  nodeSub: {
    fontFamily: fonts.bodySemi,
    fontSize: 11.5,
    color: colors.inkMuted,
    lineHeight: 15,
  },
});
