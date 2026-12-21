import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import paquete from './package.json' with { type: 'json' };

// En GitHub Pages la app vive en /fitness-/ (nombre del repositorio).
export default defineConfig({
  base: '/fitness-/',
  define: { __VERSION__: JSON.stringify(paquete.version) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Incluye la fuente (woff2) para que la app se vea igual sin internet.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
      includeAssets: ['icono.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Avocado',
        short_name: 'Avocado',
        description: 'Tu app personal de nutrición: calorías, macros y progreso.',
        lang: 'es-CO',
        theme_color: '#F3F6E6',
        background_color: '#F3F6E6',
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
