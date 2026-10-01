import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import { darkTheme, lightTheme } from './theme';

type Props = { mode?: 'light' | 'dark'; children: ReactNode };

/** Envuelve la app (o cada story) con el tema M3. */
export function ThemeProvider({ mode = 'light', children }: Props) {
  return (
    <MuiThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
