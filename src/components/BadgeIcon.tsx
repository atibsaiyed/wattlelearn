import React from 'react';
import {
  Rocket,
  Target,
  Flame,
  Sparkles,
  BookOpen,
  SpellCheck2,
  Calculator,
  Feather,
  Timer,
  Award,
  Trophy,
  Crown,
} from 'lucide-react-native';

const MAP: Record<string, any> = {
  Rocket,
  Target,
  Flame,
  Sparkles,
  BookOpen,
  SpellCheck2,
  Calculator,
  Feather,
  Timer,
  Award,
  Trophy,
  Crown,
};

export const BadgeIcon: React.FC<{ name: string; size?: number; color?: string }> = ({
  name,
  size = 22,
  color = '#0D7A6E',
}) => {
  const Icon = MAP[name] ?? Award;
  return <Icon size={size} color={color} strokeWidth={2.3} />;
};
