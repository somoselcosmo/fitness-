import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import paquete from './package.json' with { type: 'json' };

// En GitHub Pages la app vive en /fitness-/ (nombre del repositorio).
const BASE = '/fitness-/';

export default defineConfig({
  base: BASE,
  define: { __VERSION__: JSON.stringify(paquete.version) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Guarda en el celular lo que la app necesita para funcionar sin internet, incluida la fuente (woff2).
        // Los PNG de los íconos no: el navegador solo los descarga al instalar la app.
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
      },
      includeManifestIcons: false,
      manifest: {
        id: BASE,
        name: 'Avocado',
        short_name: 'Avocado',
        description: 'Tu app personal de nutrición: calorías, macros y progreso.',
        lang: 'es-CO',
        start_url: BASE,
        scope: BASE,
        theme_color: '#F3F6E6',
        background_color: '#F3F6E6',
        display: 'standalone',
        orientation: 'portrait',
        // El logo de la app. Sus íconos están en public/logos/.
        icons: [
          { src: 'logos/clasico-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'logos/clasico-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'logos/clasico-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
