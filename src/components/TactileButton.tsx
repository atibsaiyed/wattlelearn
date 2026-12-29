import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, fonts, radius } from '../theme/tokens';

interface TactileButtonProps {
  label: string;
  onPress: () => void;
  bg?: string;
  lipColor?: string;
  textColor?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  textStyle?: TextStyle;
  accessibilityLabel?: string;
  testID?: string;
}

export const TactileButton: React.FC<TactileButtonProps> = ({
  label,
  onPress,
  bg = colors.teal,
  lipColor = colors.tealDark,
  textColor = '#FFFFFF',
  icon,
  disabled = false,
  fullWidth = false,
  size = 'md',
  style,
  textStyle,
  accessibilityLabel,
  testID,
}) => {
  const pressed = useRef(new Animated.Value(0)).current;

  const lipDepth = size === 'sm' ? 3 : 4;

  const handleIn = () => {
    Animated.timing(pressed, {
      toValue: 1,
      duration: 60,
      useNativeDriver: true,
    }).start();
  };

  const handleOut = () => {
    Animated.spring(pressed, {
      toValue: 0,
      speed: 28,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  };

  const translateY = pressed.interpolate({
    inputRange: [0, 1],
    outputRange: [0, lipDepth],
  });

  const padV = size === 'sm' ? 10 : size === 'lg' ? 16 : 13;
  const padH = size === 'sm' ? 14 : size === 'lg' ? 24 : 20;
  const fontSize = size === 'sm' ? 14 : size === 'lg' ? 17 : 15.5;

  const effectiveBg = disabled ? '#DDD7C9' : bg;
  const effectiveLip = disabled ? '#C7BFAF' : lipColor;
  const effectiveText = disabled ? '#8E887B' : textColor;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handleIn}
      onPressOut={handleOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      testID={testID}
      style={[
        styles.outer,
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {/* Fixed 3D lip shadow underneath */}
      <View
        style={[
          styles.lip,
          {
            backgroundColor: effectiveLip,
            borderRadius: size === 'sm' ? radius.md : radius.lg,
            top: lipDepth,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.face,
          {
            backgroundColor: effectiveBg,
            borderRadius: size === 'sm' ? radius.md : radius.lg,
            paddingVertical: padV,
            paddingHorizontal: padH,
            marginBottom: lipDepth,
            transform: [{ translateY }],
          },
        ]}
      >
        {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[
            styles.label,
            { color: effectiveText, fontSize },
            textStyle,
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  outer: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  lip: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  face: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginRight: 8,
  },
  label: {
    fontFamily: fonts.displaySemi,
    letterSpacing: 0.2,
    textAlign: 'center',
    flexShrink: 1,
  },
});
