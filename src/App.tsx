import { Typography } from '@mui/material';
import { Button, ThemeProvider } from '.';

/** Playground: screens are designed here using only components from the library. */
export default function App() {
  return (
    <ThemeProvider>
      <main style={{ padding: 32, display: 'grid', gap: 16, justifyItems: 'start' }}>
        <Typography variant="h4">Design AI</Typography>
        <Typography variant="body1" color="text.secondary">
          React library based on the Material 3 Design Kit.
        </Typography>
        <Button>Get started</Button>
      </main>
    </ThemeProvider>
  );
}
