import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// En GitHub Pages la app vive en /fitness-/ (nombre del repositorio).
export default defineConfig({
  base: '/fitness-/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icono.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Avocado',
        short_name: 'Avocado',
        description: 'Tu app personal de nutrición: calorías, macros y progreso.',
        lang: 'es-CO',
        theme_color: '#5E8C31',
        background_color: '#FAF8F0',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'icono-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icono-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
