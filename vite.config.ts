import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/. The deploy workflow sets
  // VITE_BASE; locally (and with a custom domain) it falls back to '/'.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
});
