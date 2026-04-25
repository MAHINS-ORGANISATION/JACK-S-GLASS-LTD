import { DarkTheme, DefaultTheme, Theme } from '@react-navigation/native';

import { AppColors } from '@/constants/theme';

export const NavLightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: AppColors.light.tint,
    background: AppColors.light.background,
    card: AppColors.light.card,
    text: AppColors.light.text,
    border: AppColors.light.border,
    notification: AppColors.light.tintSecondary,
  },
};

export const NavDarkTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: AppColors.dark.tint,
    background: AppColors.dark.background,
    card: AppColors.dark.card,
    text: AppColors.dark.text,
    border: AppColors.dark.border,
    notification: AppColors.dark.tintSecondary,
  },
};
