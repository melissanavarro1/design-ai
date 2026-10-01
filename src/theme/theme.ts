import { createTheme, type Theme } from '@mui/material/styles';
import { colors, elevation, shape, typography, type ColorScheme, type TypeRole } from '../tokens/tokens';

declare module '@mui/material/styles' {
  interface Theme {
    /** Tokens M3 completos: theme.m3.colors.primaryContainer, theme.m3.shape.large, etc. */
    m3: {
      colors: ColorScheme;
      shape: typeof shape;
      elevation: typeof elevation;
      typography: typeof typography;
    };
  }
  interface ThemeOptions {
    m3?: Theme['m3'];
  }
}

/** Convierte un rol tipográfico M3 en estilos CSS. */
export const typeStyle = (role: TypeRole) => {
  const t = typography[role];
  return {
    fontFamily: typography.fontFamily,
    fontSize: `${t.size}px`,
    lineHeight: `${t.lineHeight}px`,
    fontWeight: t.weight,
    letterSpacing: `${t.tracking}px`,
  };
};

export const createM3Theme = (mode: 'light' | 'dark' = 'light'): Theme => {
  const c = colors[mode];
  return createTheme({
    m3: { colors: c, shape, elevation, typography },
    palette: {
      mode,
      primary: { main: c.primary, contrastText: c.onPrimary },
      secondary: { main: c.secondary, contrastText: c.onSecondary },
      error: { main: c.error, contrastText: c.onError },
      background: { default: c.surface, paper: c.surfaceContainerLow },
      text: { primary: c.onSurface, secondary: c.onSurfaceVariant },
      divider: c.outlineVariant,
    },
    shape: { borderRadius: shape.extraSmall },
    typography: {
      fontFamily: typography.fontFamily,
      h1: typeStyle('displayLarge'),
      h2: typeStyle('displayMedium'),
      h3: typeStyle('displaySmall'),
      h4: typeStyle('headlineLarge'),
      h5: typeStyle('headlineMedium'),
      h6: typeStyle('headlineSmall'),
      subtitle1: typeStyle('titleMedium'),
      subtitle2: typeStyle('titleSmall'),
      body1: typeStyle('bodyLarge'),
      body2: typeStyle('bodyMedium'),
      caption: typeStyle('bodySmall'),
      button: { ...typeStyle('labelLarge'), textTransform: 'none' },
      overline: typeStyle('labelSmall'),
    },
  });
};

export const lightTheme = createM3Theme('light');
export const darkTheme = createM3Theme('dark');
