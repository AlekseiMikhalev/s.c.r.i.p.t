import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    host: '127.0.0.1',
    // Polling keeps HMR reliable on file systems without native watch events.
    // Opt out with VITE_NO_POLLING=1 if your machine supports inotify/FSEvents.
    watch: process.env.VITE_NO_POLLING
      ? undefined
      : {
          usePolling: true,
          interval: 1000,
          ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**'],
        },
  },
  preview: { host: '127.0.0.1' },
  build: { sourcemap: true },
});
