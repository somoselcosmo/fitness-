/*
 * Botón/gesto "atrás" de Android.
 *
 * En una app instalada, "atrás" sin historial cierra la app. Para que cierre
 * primero la ventana abierta (buscador, hojas, pasos de la bienvenida), cada
 * "capa" abierta se registra aquí. Mientras haya capas, se mantiene UNA entrada
 * de guardia en el historial: al ir atrás se consume la guardia, se cierra la
 * capa de encima y, si quedan capas, se vuelve a poner la guardia.
 */

type Capa = { alAtras: () => boolean | void };

const pila: Capa[] = [];
let guardia = false; // hay una entrada de guardia encima del historial
let pendientes = 0; // "atrás" silenciosos en camino (al cerrar capas desde la interfaz)
let rearmar = false; // poner la guardia apenas terminen los "atrás" silenciosos

function ponerGuardia() {
  history.pushState({ avocado: 'guardia' }, '');
  guardia = true;
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (pendientes > 0) {
      pendientes--;
      if (pendientes === 0 && rearmar) {
        rearmar = false;
        if (pila.length) ponerGuardia();
      }
      return;
    }
    guardia = false;
    const tope = pila[pila.length - 1];
    if (!tope) return;
    // Si la capa devuelve true, sigue abierta (por ejemplo, retrocede un paso).
    if (!tope.alAtras()) pila.pop();
    if (pila.length) ponerGuardia();
  });
}

/** Registra una capa. Devuelve la función para quitarla cuando se cierra desde la interfaz. */
export function abrirCapa(alAtras: () => boolean | void): () => void {
  const capa: Capa = { alAtras };
  pila.push(capa);
  if (!guardia) {
    if (pendientes > 0) rearmar = true;
    else ponerGuardia();
  }
  return () => {
    const i = pila.indexOf(capa);
    if (i === -1) return; // ya la cerró el gesto "atrás"
    pila.splice(i, 1);
    if (pila.length === 0 && guardia) {
      guardia = false;
      rearmar = false;
      pendientes++;
      history.back();
    }
  };
}
