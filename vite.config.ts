import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA, type ManifestOptions } from 'vite-plugin-pwa';
import paquete from './package.json' with { type: 'json' };

// En GitHub Pages la app vive en /fitness-/ (nombre del repositorio).
const BASE = '/fitness-/';

// Los mismos logos que en src/lib/logos.ts. Sus íconos están en public/logos/.
const LOGOS = ['clasico', 'linea', 'hoja'] as const;
type Logo = (typeof LOGOS)[number];

// Un manifiesto por logo: lo único que cambia son los íconos. Todos comparten el mismo id,
// así el navegador sabe que es la misma app, escojas el logo que escojas.
function manifiesto(logo: Logo): Partial<ManifestOptions> {
  return {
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
    icons: [
      { src: `logos/${logo}-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `logos/${logo}-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `logos/${logo}-maskable.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}

// El manifiesto del logo Clásico lo escribe vite-plugin-pwa (manifest.webmanifest).
// Este plugin escribe los de los otros logos: manifest-linea.webmanifest y manifest-hoja.webmanifest.
function manifiestosDeLogos(): Plugin {
  return {
    name: 'avocado-manifiestos-de-logos',
    apply: 'build',
    generateBundle() {
      for (const logo of LOGOS) {
        if (logo === 'clasico') continue;
        this.emitFile({ type: 'asset', fileName: `manifest-${logo}.webmanifest`, source: JSON.stringify(manifiesto(logo)) });
      }
    },
  };
}

export default defineConfig({
  base: BASE,
  define: { __VERSION__: JSON.stringify(paquete.version) },
  plugins: [
    react(),
    manifiestosDeLogos(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Guarda en el celular lo que la app necesita para funcionar sin internet, incluida la fuente (woff2).
        // Los PNG de los íconos no: el navegador solo los descarga al instalar la app.
        globPatterns: ['**/*.{js,css,html,svg,woff2}', 'manifest-*.webmanifest'],
      },
      includeManifestIcons: false,
      manifest: manifiesto('clasico'),
    }),
  ],
});
