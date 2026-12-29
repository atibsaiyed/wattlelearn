import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

interface BotanicalBackdropProps {
  variant?: 'teal' | 'cream' | 'gold' | 'reading';
  height?: number;
}

/**
 * Handcrafted SVG botanical hero backdrop inspired by Australian eucalyptus leaves,
 * sunlit wattle blossoms, and soft rolling hills — replaces flat box-card headers.
 */
export const BotanicalBackdrop: React.FC<BotanicalBackdropProps> = ({
  variant = 'teal',
  height = 240,
}) => {
  const palette =
    variant === 'teal'
      ? {
          c1: '#0B6C61',
          c2: '#138D7E',
          c3: '#1FA998',
          leaf: '#0A5950',
          leafSoft: '#2EC0AE',
          blossom: '#F5B82E',
          hill: '#09584F',
        }
      : variant === 'gold'
      ? {
          c1: '#FFF3CC',
          c2: '#FDE7A2',
          c3: '#FAF7F2',
          leaf: '#D9A11E',
          leafSoft: '#F3C84F',
          blossom: '#0D7A6E',
          hill: '#F7E7B8',
        }
      : variant === 'reading'
      ? {
          c1: '#1550B5',
          c2: '#1E64D8',
          c3: '#3C82EE',
          leaf: '#103D8C',
          leafSoft: '#5A9BFF',
          blossom: '#F5B82E',
          hill: '#12469E',
        }
      : {
          c1: '#F7F2E7',
          c2: '#FAF7F2',
          c3: '#E7F4F1',
          leaf: '#C9DFD9',
          leafSoft: '#DCEBE7',
          blossom: '#F5C451',
          hill: '#EFE7D6',
        };

  return (
    <View style={[styles.wrap, { height }]} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 420 240"
        preserveAspectRatio="xMidYMid slice"
      >
        <Defs>
          <LinearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={palette.c1} />
            <Stop offset="55%" stopColor={palette.c2} />
            <Stop offset="100%" stopColor={palette.c3} />
          </LinearGradient>
        </Defs>

        <Rect x="0" y="0" width="420" height="240" fill={`url(#grad-${variant})`} />

        {/* Soft sunlit orb */}
        <Circle cx="355" cy="48" r="68" fill={palette.blossom} fillOpacity="0.16" />
        <Circle cx="355" cy="48" r="38" fill={palette.blossom} fillOpacity="0.18" />

        {/* Gentle distant rolling hill */}
        <Path
          d="M0 198 Q 120 156, 250 184 T 420 164 L 420 240 L 0 240 Z"
          fill={palette.hill}
          fillOpacity="0.32"
        />
        <Path
          d="M0 212 Q 160 182, 300 206 T 420 192 L 420 240 L 0 240 Z"
          fill={palette.hill}
          fillOpacity="0.22"
        />

        {/* Stylised eucalyptus branch left */}
        <Path
          d="M-8 145 Q 34 115, 72 86"
          stroke={palette.leaf}
          strokeWidth="2.5"
          strokeOpacity="0.35"
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M22 122 C 8 106, 12 86, 28 84 C 36 100, 34 114, 22 122 Z"
          fill={palette.leafSoft}
          fillOpacity="0.26"
        />
        <Path
          d="M44 106 C 34 86, 42 66, 56 68 C 60 86, 56 98, 44 106 Z"
          fill={palette.leafSoft}
          fillOpacity="0.22"
        />
        <Path
          d="M36 116 C 52 110, 68 118, 66 132 C 50 134, 42 128, 36 116 Z"
          fill={palette.leaf}
          fillOpacity="0.22"
        />

        {/* Wattle blossom cluster top right */}
        <Circle cx="368" cy="112" r="6" fill={palette.blossom} fillOpacity="0.45" />
        <Circle cx="382" cy="120" r="5" fill={palette.blossom} fillOpacity="0.38" />
        <Circle cx="376" cy="102" r="4.5" fill={palette.blossom} fillOpacity="0.42" />
        <Circle cx="358" cy="124" r="4" fill={palette.blossom} fillOpacity="0.35" />
        <Circle cx="390" cy="108" r="3.5" fill={palette.blossom} fillOpacity="0.32" />

        {/* Subtle sparkle dots */}
        <Circle cx="110" cy="36" r="2.5" fill="#FFFFFF" fillOpacity="0.38" />
        <Circle cx="268" cy="52" r="2" fill="#FFFFFF" fillOpacity="0.32" />
        <Circle cx="195" cy="24" r="1.8" fill="#FFFFFF" fillOpacity="0.28" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
});
