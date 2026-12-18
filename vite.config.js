import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration - keeps the dev server and production build simple.
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 5173,
    open: false,
  },
});
