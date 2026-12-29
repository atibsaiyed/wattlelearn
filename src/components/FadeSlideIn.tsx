import React, { useEffect, useRef } from 'react';
import { Animated, Easing, ViewStyle } from 'react-native';

interface FadeSlideInProps {
  delay?: number;
  distance?: number;
  duration?: number;
  style?: ViewStyle;
  children: React.ReactNode;
}

/**
 * Staggered micro-entrance animation so screens and cards arrive fluidly
 * instead of snapping flat onto the viewport.
 */
export const FadeSlideIn: React.FC<FadeSlideInProps> = ({
  delay = 0,
  distance = 14,
  duration = 380,
  style,
  children,
}) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [delay, duration, progress]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [distance, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};
