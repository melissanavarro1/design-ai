import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Builds the component library (src/index.ts) into dist/, so other projects can install it.
// React, MUI and Emotion are peer dependencies: the consuming app provides them.
const external = [/^react(\/.*)?$/, /^react-dom(\/.*)?$/, /^@mui\//, /^@emotion\//]

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: { external },
  },
})
