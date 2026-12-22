# Avocado 🥑

App personal de nutrición para el celular: calorías, macros (proteínas,
carbohidratos y grasas) y progreso. Funciona sin internet y guarda los datos
solo en el teléfono.

- Notas y decisiones del proyecto: [`notas/`](notas/README.md)
- Estado: **etapas 1 y 2** listas (perfil, meta diaria y diario de comidas), con el pulido y, en la versión 0.4.1, la pregunta de ejercicio, restaurar una copia desde el inicio y alimentos para entrenar; en la 0.4.2, filtros para encontrar alimentos más rápido (ver `notas/09-pulido.md`); en la 0.5.0, el registro de agua (ver `notas/10-agua.md`); en la 0.6.0, el registro de peso con gráfica, el ritmo para subir y la lista de suplementos (ver `notas/11-peso-ritmo-suplementos.md`); en la 0.6.1, categoría para los alimentos que creas. El logo definitivo está por escoger (ver `notas/03-decisiones-abiertas.md`).

## Probarla en tu computador

Necesitas [Node.js](https://nodejs.org) 22 o más reciente.

```bash
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # abre la app en http://localhost:5173/fitness-/
npm test         # corre las pruebas de los cálculos
npm run build    # genera la versión final en la carpeta dist/
```

`npm run dev` también muestra una dirección de red (por ejemplo
`http://192.168.1.10:5173/fitness-/`) para abrirla desde el celular si está en la
misma red WiFi.

## Publicarla en GitHub Pages

1. En GitHub: **Settings → Pages → Source: GitHub Actions**.
2. Cada vez que se sube código a la rama `main`, se publica sola en
   `https://<tu-usuario>.github.io/fitness-/`.
3. En el celular, abre esa dirección y elige **"Agregar a la pantalla de inicio"**
   (o "Instalar app").

## Cómo está hecho

- React + Vite + TypeScript.
- `vite-plugin-pwa`: la hace instalable y le permite funcionar sin internet.
- `src/lib/calculos.ts`: fórmulas de calorías y macros (con pruebas en `calculos.test.ts`).
- `src/componentes/`: las pantallas (Bienvenida, Hoy, Progreso, Ajustes).
