import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { darkTheme, lightTheme } from './theme';

type Props = { mode?: 'light' | 'dark'; children: ReactNode };

/**
 * Wraps the app (or each story) with the M3 theme.
 * The app must load the Roboto font (400 and 500), e.g. `import '@fontsource/roboto/400.css'`.
 */
export function ThemeProvider({ mode = 'light', children }: Props) {
  return (
    <MuiThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
