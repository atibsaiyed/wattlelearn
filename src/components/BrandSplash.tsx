import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { BotanicalBackdrop } from './BotanicalBackdrop';
import { AnimatedMascot } from './AnimatedMascot';
import { colors, fonts } from '../theme/tokens';

interface BrandSplashProps {
  ready: boolean;
  onFinished: () => void;
}

/**
 * Handcrafted animated launch reveal — gives WattleLearn a joyful, real-app opening
 * ("100% Free Aussie NAPLAN Learning") instead of a blank loading spinner.
 * Uses refs for ready/minDone so dismiss never hits a stale React closure,
 * plus a hard safety timeout so it can never block the app.
 */
export const BrandSplash: React.FC<BrandSplashProps> = ({ ready, onFinished }) => {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.84)).current;
  const barWidth = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  const readyRef = useRef(ready);
  const minDoneRef = useRef(false);
  const dismissedRef = useRef(false);
  const onFinishedRef = useRef(onFinished);

  readyRef.current = ready;
  onFinishedRef.current = onFinished;

  const tryDismiss = () => {
    if (dismissedRef.current || !minDoneRef.current || !readyRef.current) return;
    dismissedRef.current = true;
    Animated.timing(containerOpacity, {
      toValue: 0,
      duration: 280,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => onFinishedRef.current());
    // Hard safety unmount in case an animation callback is skipped on web/background tab
    setTimeout(() => onFinishedRef.current(), 380);
  };

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        speed: 14,
        bounciness: 10,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(barWidth, {
        toValue: 1,
        duration: 1050,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const t = setTimeout(() => {
      minDoneRef.current = true;
      tryDismiss();
    }, 1150);

    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    readyRef.current = ready;
    if (ready) {
      tryDismiss();
    }
  }, [ready]);

  return (
    <Animated.View
      style={[styles.wrap, { opacity: containerOpacity }]}
      pointerEvents={ready && minDoneRef.current ? 'none' : 'auto'}
    >
      <BotanicalBackdrop variant="teal" height={960} />

      <Animated.View
        style={[
          styles.center,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <AnimatedMascot
          size={126}
          mood="wave"
          ringColor="#F5B82E"
          haloColor="rgba(255, 255, 255, 0.16)"
        />
        <Text style={styles.brand}>WattleLearn</Text>
        <Text style={styles.tagline}>Free NAPLAN Learning · Years 3, 5, 7 &amp; 9</Text>

        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              {
                width: '100%',
                transform: [
                  {
                    translateX: barWidth.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-84, 0],
                    }),
                  },
                  { scaleX: barWidth },
                ],
              },
            ]}
          />
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <ShieldCheck size={15} color="rgba(255,255,255,0.9)" />
        <Text style={styles.footerText}>
          100% Free Forever · Zero Ads · Made for Aussie Families
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.tealDark,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  center: {
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  brand: {
    fontFamily: fonts.display,
    fontSize: 40,
    color: '#FFFFFF',
    marginTop: 18,
    letterSpacing: 0.3,
  },
  tagline: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 4,
    textAlign: 'center',
  },
  track: {
    width: 168,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    overflow: 'hidden',
    marginTop: 28,
  },
  fill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#F5B82E',
  },
  footer: {
    position: 'absolute',
    bottom: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 16,
  },
  footerText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.9)',
  },
});
