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
        <Circle cx="315" cy="56" r="58" fill={palette.blossom} fillOpacity="0.16" />
        <Circle cx="315" cy="56" r="32" fill={palette.blossom} fillOpacity="0.2" />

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
          d="M110 150 Q 138 118, 168 88"
          stroke={palette.leaf}
          strokeWidth="2.5"
          strokeOpacity="0.32"
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M132 126 C 118 110, 122 92, 138 90 C 145 106, 142 118, 132 126 Z"
          fill={palette.leafSoft}
          fillOpacity="0.28"
        />
        <Path
          d="M150 108 C 140 88, 148 70, 162 72 C 166 90, 160 102, 150 108 Z"
          fill={palette.leafSoft}
          fillOpacity="0.24"
        />
        <Path
          d="M142 120 C 158 114, 174 122, 170 136 C 156 138, 148 132, 142 120 Z"
          fill={palette.leaf}
          fillOpacity="0.22"
        />

        {/* Wattle blossom cluster top right */}
        <Circle cx="288" cy="108" r="6" fill={palette.blossom} fillOpacity="0.48" />
        <Circle cx="301" cy="116" r="5" fill={palette.blossom} fillOpacity="0.4" />
        <Circle cx="296" cy="98" r="4.5" fill={palette.blossom} fillOpacity="0.44" />
        <Circle cx="278" cy="120" r="4" fill={palette.blossom} fillOpacity="0.36" />
        <Circle cx="309" cy="104" r="3.5" fill={palette.blossom} fillOpacity="0.34" />

        {/* Subtle sparkle dots */}
        <Circle cx="155" cy="40" r="2.8" fill="#FFFFFF" fillOpacity="0.42" />
        <Circle cx="268" cy="52" r="2.2" fill="#FFFFFF" fillOpacity="0.35" />
        <Circle cx="205" cy="24" r="2" fill="#FFFFFF" fillOpacity="0.3" />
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
