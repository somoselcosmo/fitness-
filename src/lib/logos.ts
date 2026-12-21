import type { Logo } from './tipos';

/** Los logos que se pueden escoger en Ajustes. El primero es el que viene de fábrica. */
export const LOGOS: { id: Logo; nombre: string }[] = [
  { id: 'clasico', nombre: 'Clásico' },
  { id: 'linea', nombre: 'Línea' },
  { id: 'hoja', nombre: 'Con hoja' },
];

export const esLogo = (valor: unknown): valor is Logo => LOGOS.some((l) => l.id === valor);

const BASE = import.meta.env.BASE_URL;

/** El dibujo del logo, para mostrarlo dentro de la app. */
export const rutaLogo = (logo: Logo) => `${BASE}logos/${logo}.svg`;

/**
 * Pone el logo en la pestaña del navegador y en el manifiesto, que es de donde el celular toma el ícono
 * cuando instalas la app. Un ícono que ya está en la pantalla de inicio no cambia: hay que volver a instalar.
 */
export function aplicarLogo(logo: Logo) {
  cambiarEnlace('manifest', logo === 'clasico' ? 'manifest.webmanifest' : `manifest-${logo}.webmanifest`);
  cambiarEnlace('apple-touch-icon', `logos/${logo}-180.png`);
  cambiarEnlace('icon', `logos/${logo}.svg`);
}

function cambiarEnlace(rel: string, archivo: string) {
  const enlace = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  const ruta = BASE + archivo;
  // Solo si cambia: así el navegador no vuelve a leer el manifiesto sin necesidad.
  if (enlace && enlace.getAttribute('href') !== ruta) enlace.setAttribute('href', ruta);
}
