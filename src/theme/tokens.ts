import { Platform } from 'react-native';

export const colors = {
  // Warm sunlit paper canvas & surfaces
  bg: '#FAF7F2',
  bgElevated: '#F3EFE6',
  surface: '#FFFFFF',
  surfaceWarm: '#FFFDF9',
  border: '#E8E1D3',
  borderStrong: '#D5CBB7',

  // Text hierarchy
  ink: '#1C2426',
  inkSoft: '#49565A',
  inkMuted: '#728084',

  // Primary brand: Deep Eucalyptus Teal
  teal: '#0D7A6E',
  tealDark: '#095950',
  tealLight: '#E3F4F1',
  tealMid: '#249A8D',

  // Secondary: Wattle Gold
  gold: '#F0A500',
  goldDark: '#C28200',
  goldLight: '#FFF5DA',
  goldText: '#8A5B00',

  // Semantic feedback
  success: '#1D9A5F',
  successDark: '#147246',
  successLight: '#E5F7EE',
  error: '#D94B57',
  errorDark: '#AA313B',
  errorLight: '#FDECEE',
  warning: '#C96A14',
  warningLight: '#FFF3E6',

  // Domain color palette (high contrast & joyful)
  reading: '#1E64D8',
  readingDark: '#1447A0',
  readingLight: '#EAF2FF',

  conventions: '#D6455D',
  conventionsDark: '#A32D41',
  conventionsLight: '#FDEEF1',

  numeracy: '#0D7A6E',
  numeracyDark: '#095950',
  numeracyLight: '#E3F4F1',

  writing: '#C96A14',
  writingDark: '#964B09',
  writingLight: '#FFF3E6',

  // Proficiency levels (official NAPLAN reporting scale)
  exceeding: '#0D7A6E',
  exceedingBg: '#E3F4F1',
  strong: '#1E64D8',
  strongBg: '#EAF2FF',
  developing: '#B86E00',
  developingBg: '#FFF4D8',
  support: '#C2414D',
  supportBg: '#FDECEE',
} as const;

export const fonts = {
  display: 'Fredoka_700Bold',
  displaySemi: 'Fredoka_600SemiBold',
  displayMed: 'Fredoka_500Medium',
  body: 'Nunito_400Regular',
  bodySemi: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_700Bold',
  bodyExtra: 'Nunito_800ExtraBold',
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  }),
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const shadows = {
  card: Platform.select({
    web: {
      boxShadow: '0 4px 14px rgba(28, 36, 38, 0.05), 0 1px 2px rgba(28, 36, 38, 0.04)',
    } as any,
    default: {
      shadowColor: '#1C2426',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
  }),
  floating: Platform.select({
    web: {
      boxShadow: '0 10px 30px rgba(28, 36, 38, 0.12)',
    } as any,
    default: {
      shadowColor: '#1C2426',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.14,
      shadowRadius: 16,
      elevation: 8,
    },
  }),
} as const;

export const MAX_CONTENT_WIDTH = 780;
