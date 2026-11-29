import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()], base: './', build: { chunkSizeWarningLimit: 1800 },
  server: { proxy: { '/api': { target: process.env.VITE_PROXY_TARGET || 'http://localhost:4000', changeOrigin: true } } }, // dev: browser talks to /api, Vite forwards to the Express server
});
