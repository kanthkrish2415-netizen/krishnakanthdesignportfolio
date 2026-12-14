import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    watch: {
      ignored: [
        '**/public/models/**',
        '**/public/assets/**',
        '**/images/**',
        '**/Smart chef mobile app/**',
        '**/old portfolio/**',
        '**/Assets for motion/**',
        '**/Assets/**',
      ],
    },
  },
});
