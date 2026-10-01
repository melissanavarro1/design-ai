import { Typography } from '@mui/material';
import { Button, ThemeProvider } from '.';

/** Área de pruebas: aquí se diseñan pantallas usando solo componentes de la librería. */
export default function App() {
  return (
    <ThemeProvider>
      <main style={{ padding: 32, display: 'grid', gap: 16, justifyItems: 'start' }}>
        <Typography variant="h4">Design AI</Typography>
        <Typography variant="body1" color="text.secondary">
          Librería React basada en el Material 3 Design Kit.
        </Typography>
        <Button>Empezar</Button>
      </main>
    </ThemeProvider>
  );
}
