import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { VitePWA } from 'vite-plugin-pwa';
import basicSsl from '@vitejs/plugin-basic-ssl';

// https://vite.dev/config/
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    exclude: ['node_modules/**', 'dist/**'],
  },
  server: {
    host: true, // Listen on all network addresses (0.0.0.0)
  },
  plugins: [
    react(),
    basicSsl(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'logo.svg', 'icons.svg'],
      manifest: {
        name: 'PoseMate AI - Intelligent Photography Assistant',
        short_name: 'PoseMate AI',
        description: 'Environment-aware photography poses and real-time live camera coach',
        theme_color: '#07090e',
        background_color: '#07090e',
        display: 'standalone',
        icons: [
          {
            src: 'favicon.svg',
            sizes: '192x192 512x512',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,task,wasm}'],
        maximumFileSizeToCacheInBytes: 25 * 1024 * 1024, // Allow pre-caching 13MB WASM & 5.7MB model
      },
    }),
  ],
});
