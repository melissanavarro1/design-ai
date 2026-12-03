/**
 * Design tokens from the Material 3 Design Kit (Figma).
 * Source: variables "Schemes/*" (M3 collection, modes "Light" and "Dark"), "Static/*", "Corner/*"
 * and "M3/Elevation Light/*". Synced with Figma on 2026-12-03 (blue primary).
 *
 * This file is the SINGLE source of truth for colors, typography, shapes and shadows.
 * No component may use hard-coded values (#hex, px) that don't come from here.
 */

export const colors = {
  light: {
    primary: '#0856CF',
    onPrimary: '#FFFFFF',
    primaryContainer: '#DAE2FF',
    onPrimaryContainer: '#0040A1',
    secondary: '#585E72',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#DCE1F9',
    onSecondaryContainer: '#41475A',
    tertiary: '#7D5260',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#FFD8E4',
    onTertiaryContainer: '#633B48',
    error: '#B3261E',
    onError: '#FFFFFF',
    errorContainer: '#F9DEDC',
    onErrorContainer: '#852221',
    surface: '#FEF7FF',
    onSurface: '#1D1B20',
    surfaceVariant: '#E7E0EC',
    onSurfaceVariant: '#49454F',
    surfaceDim: '#DED8E1',
    surfaceBright: '#FEF7FF',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F7F2FA',
    surfaceContainer: '#F3EDF7',
    surfaceContainerHigh: '#ECE6F0',
    surfaceContainerHighest: '#E6E0E9',
    outline: '#79747E',
    outlineVariant: '#CAC4D0',
    inverseSurface: '#322F35',
    inverseOnSurface: '#F5EFF7',
    inversePrimary: '#B2C5FF',
    shadow: '#000000',
    scrim: '#000000',
  },
  dark: {
    primary: '#B2C5FF',
    onPrimary: '#002B72',
    primaryContainer: '#0040A1',
    onPrimaryContainer: '#DAE2FF',
    secondary: '#C0C6DD',
    onSecondary: '#293042',
    secondaryContainer: '#414759',
    onSecondaryContainer: '#DCE1F9',
    tertiary: '#EFB8C8',
    onTertiary: '#492532',
    tertiaryContainer: '#633B48',
    onTertiaryContainer: '#FFD8E4',
    error: '#F2B8B5',
    onError: '#601410',
    errorContainer: '#8C1D18',
    onErrorContainer: '#F9DEDC',
    surface: '#141218',
    onSurface: '#E6E0E9',
    surfaceVariant: '#49454F',
    onSurfaceVariant: '#CAC4D0',
    surfaceDim: '#141218',
    surfaceBright: '#3B383E',
    surfaceContainerLowest: '#0F0D13',
    surfaceContainerLow: '#1D1B20',
    surfaceContainer: '#211F26',
    surfaceContainerHigh: '#2B2930',
    surfaceContainerHighest: '#36343B',
    outline: '#938F99',
    outlineVariant: '#49454F',
    inverseSurface: '#E6E0E9',
    inverseOnSurface: '#322F35',
    inversePrimary: '#0856CF',
    shadow: '#000000',
    scrim: '#000000',
  },
} as const;

export type ColorScheme = { [K in keyof typeof colors.light]: string };
export type ColorRole = keyof ColorScheme;

/** Opacity of state layers (hover, focus, pressed) and of the disabled state. */
export const stateLayers = {
  hover: 0.08,
  focus: 0.1,
  pressed: 0.1,
  disabledContainer: 0.1,
  disabledContent: 0.38,
} as const;

type TypeStyle = { size: number; lineHeight: number; weight: 400 | 500; tracking: number };

/** M3 type scale (Roboto). Sizes and tracking in px. */
export const typography = {
  fontFamily: '"Roboto", system-ui, sans-serif',
  displayLarge: { size: 57, lineHeight: 64, weight: 400, tracking: -0.25 },
  displayMedium: { size: 45, lineHeight: 52, weight: 400, tracking: 0 },
  displaySmall: { size: 36, lineHeight: 44, weight: 400, tracking: 0 },
  headlineLarge: { size: 32, lineHeight: 40, weight: 400, tracking: 0 },
  headlineMedium: { size: 28, lineHeight: 36, weight: 400, tracking: 0 },
  headlineSmall: { size: 24, lineHeight: 32, weight: 400, tracking: 0 },
  titleLarge: { size: 22, lineHeight: 28, weight: 400, tracking: 0 },
  titleMedium: { size: 16, lineHeight: 24, weight: 500, tracking: 0.15 },
  titleSmall: { size: 14, lineHeight: 20, weight: 500, tracking: 0.1 },
  bodyLarge: { size: 16, lineHeight: 24, weight: 400, tracking: 0.5 },
  bodyMedium: { size: 14, lineHeight: 20, weight: 400, tracking: 0.25 },
  bodySmall: { size: 12, lineHeight: 16, weight: 400, tracking: 0.4 },
  labelLarge: { size: 14, lineHeight: 20, weight: 500, tracking: 0.1 },
  labelMedium: { size: 12, lineHeight: 16, weight: 500, tracking: 0.5 },
  labelSmall: { size: 11, lineHeight: 16, weight: 500, tracking: 0.5 },
} as const satisfies Record<string, TypeStyle | string>;

export type TypeRole = Exclude<keyof typeof typography, 'fontFamily'>;

/** Corner radii ("Corner/*" in Figma), in px. */
export const shape = {
  none: 0,
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  extraLarge: 28,
  full: 9999,
} as const;

/** Shadows ("M3/Elevation Light/*" in Figma). */
export const elevation = {
  0: 'none',
  1: '0px 1px 2px 0px rgba(0,0,0,0.3), 0px 1px 3px 1px rgba(0,0,0,0.15)',
  2: '0px 1px 2px 0px rgba(0,0,0,0.3), 0px 2px 6px 2px rgba(0,0,0,0.15)',
  3: '0px 1px 3px 0px rgba(0,0,0,0.3), 0px 4px 8px 3px rgba(0,0,0,0.15)',
  4: '0px 2px 3px 0px rgba(0,0,0,0.3), 0px 6px 10px 4px rgba(0,0,0,0.15)',
  5: '0px 4px 4px 0px rgba(0,0,0,0.3), 0px 8px 12px 6px rgba(0,0,0,0.15)',
} as const;

/** Spacing scale (multiples of 4px). */
export const spacing = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;
