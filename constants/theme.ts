import { MD3LightTheme, MD3Theme } from 'react-native-paper';

type BaseMD3Colors = typeof MD3LightTheme.colors;

export interface ExtendedMD3Colors extends BaseMD3Colors {
  pink: string;
  yellow: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  primaryFixed: string;
  onPrimaryFixed: string;
  primaryFixedDim: string;
  secondaryFixed: string;
  onSecondaryFixed: string;
  secondaryFixedDim: string;
  tertiaryFixed: string;
  onTertiaryFixed: string;
  tertiaryFixedDim: string;
  onPrimaryFixedVariant: string;
  onSecondaryFixedVariant: string;
  onTertiaryFixedVariant: string;
}

type MD3Fonts = typeof MD3LightTheme.fonts;

export type AppTheme = Omit<MD3Theme, 'colors' | 'fonts'> & {
  colors: ExtendedMD3Colors;
  fonts: MD3Fonts;
  fontsProminent: MD3Fonts;
};

export const theme: AppTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,

    // Extended colors mapped to MD3 defaults
    pink: MD3LightTheme.colors.primary,
    yellow: MD3LightTheme.colors.secondary,

    surfaceDim: MD3LightTheme.colors.surfaceVariant,
    surfaceBright: MD3LightTheme.colors.surface,

    surfaceContainerLowest: MD3LightTheme.colors.surface,
    surfaceContainerLow: MD3LightTheme.colors.surfaceVariant,
    surfaceContainer: MD3LightTheme.colors.surfaceVariant,
    surfaceContainerHigh: MD3LightTheme.colors.surfaceVariant,
    surfaceContainerHighest: MD3LightTheme.colors.surfaceVariant,

    primaryFixed: MD3LightTheme.colors.primary,
    onPrimaryFixed: MD3LightTheme.colors.onPrimary,
    primaryFixedDim: MD3LightTheme.colors.primary,

    secondaryFixed: MD3LightTheme.colors.secondary,
    onSecondaryFixed: MD3LightTheme.colors.onSecondary,
    secondaryFixedDim: MD3LightTheme.colors.secondary,

    tertiaryFixed: MD3LightTheme.colors.tertiary,
    onTertiaryFixed: MD3LightTheme.colors.onTertiary,
    tertiaryFixedDim: MD3LightTheme.colors.tertiary,

    onPrimaryFixedVariant: MD3LightTheme.colors.onPrimary,
    onSecondaryFixedVariant: MD3LightTheme.colors.onSecondary,
    onTertiaryFixedVariant: MD3LightTheme.colors.onTertiary,
  },
  fonts: MD3LightTheme.fonts,
  fontsProminent: MD3LightTheme.fonts,
};
