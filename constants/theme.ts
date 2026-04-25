import { Platform } from 'react-native';

export const Palette = {
  deep: '#080f1e',
  ink: '#0f172a',
  slate: '#1e293b',
  charcoal: '#1a1a2e',
  mist: '#64748b',
  frost: '#e2e8f0',
  snow: '#f8fafc',
  white: '#ffffff',

  teal: '#0d9488',
  tealDark: '#0f766e',
  tealMuted: '#5eead4',
  tealLight: '#ccfbf1',
  tealGlow: 'rgba(13,148,136,0.15)',

  emerald: '#059669',
  emeraldLight: '#d1fae5',

  amber: '#f59e0b',
  amberSoft: '#fef3c7',
  amberGlow: 'rgba(245,158,11,0.12)',

  rose: '#f43f5e',
  roseLight: '#ffe4e6',

  violet: '#8b5cf6',
  violetLight: '#ede9fe',

  sky: '#0ea5e9',
  skyLight: '#e0f2fe',

  glassHighlight: 'rgba(255,255,255,0.12)',
  glassDark: 'rgba(0,0,0,0.35)',
} as const;

export const AppColors = {
  light: {
    text: Palette.ink,
    textSecondary: Palette.mist,
    background: Palette.snow,
    card: Palette.white,
    cardElevated: '#ffffff',
    border: '#f1f5f9',
    tint: Palette.teal,
    tintSecondary: Palette.amber,
    accent: Palette.violet,
    success: Palette.emerald,
    danger: Palette.rose,
    tabIconDefault: '#94a3b8',
    tabIconSelected: Palette.teal,
    gradientStart: '#ecfdf5',
    gradientEnd: '#f0f9ff',
    gradientHero: ['#0d9488', '#0f766e', '#065f46'] as string[],
    overlay: 'rgba(15, 23, 42, 0.5)',
    inputBg: '#f8fafc',
    inputBorder: '#e2e8f0',
    badgeBg: 'rgba(13,148,136,0.08)',
  },
  dark: {
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    background: Palette.deep,
    card: '#111827',
    cardElevated: '#1e293b',
    border: '#1e293b',
    tint: Palette.tealMuted,
    tintSecondary: Palette.amber,
    accent: '#a78bfa',
    success: '#34d399',
    danger: '#fb7185',
    tabIconDefault: '#64748b',
    tabIconSelected: Palette.tealMuted,
    gradientStart: '#0f172a',
    gradientEnd: '#134e4a',
    gradientHero: ['#134e4a', '#0f172a', '#080f1e'] as string[],
    overlay: 'rgba(0, 0, 0, 0.6)',
    inputBg: '#111827',
    inputBorder: '#1e293b',
    badgeBg: 'rgba(94,234,212,0.08)',
  },
};

export type ColorSchemeName = 'light' | 'dark';

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});

export const Colors = {
  light: {
    text: AppColors.light.text,
    background: AppColors.light.background,
    tint: AppColors.light.tint,
    icon: AppColors.light.textSecondary,
    tabIconDefault: AppColors.light.tabIconDefault,
    tabIconSelected: AppColors.light.tabIconSelected,
  },
  dark: {
    text: AppColors.dark.text,
    background: AppColors.dark.background,
    tint: AppColors.dark.tint,
    icon: AppColors.dark.textSecondary,
    tabIconDefault: AppColors.dark.tabIconDefault,
    tabIconSelected: AppColors.dark.tabIconSelected,
  },
};
