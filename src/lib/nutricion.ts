import type { Alimento, Comida, Nutrientes, Registro } from './tipos';

export const COMIDAS: { id: Comida; nombre: string }[] = [
  { id: 'desayuno', nombre: 'Desayuno' },
  { id: 'almuerzo', nombre: 'Almuerzo' },
  { id: 'cena', nombre: 'Cena' },
  { id: 'snacks', nombre: 'Snacks' },
];

export const CERO: Nutrientes = { kcal: 0, proteinas: 0, carbohidratos: 0, grasas: 0 };

/** Nutrientes de una cantidad en gramos de un alimento (valores por 100 g). */
export function nutrientesDe(a: Alimento, gramos: number): Nutrientes {
  const f = gramos / 100;
  return {
    kcal: a.kcal * f,
    proteinas: a.proteinas * f,
    carbohidratos: a.carbohidratos * f,
    grasas: a.grasas * f,
  };
}

export function sumar(lista: Nutrientes[]): Nutrientes {
  return lista.reduce(
    (t, n) => ({
      kcal: t.kcal + n.kcal,
      proteinas: t.proteinas + n.proteinas,
      carbohidratos: t.carbohidratos + n.carbohidratos,
      grasas: t.grasas + n.grasas,
    }),
    CERO,
  );
}

/** Gramos de una cantidad de porciones ("g" = gramos directos). */
export function gramosDe(a: Alimento, porcion: string, cantidad: number): number {
  if (porcion === 'g') return cantidad;
  const p = a.porciones.find((x) => x.nombre === porcion);
  return (p?.gramos ?? 100) * cantidad;
}

let contador = 0;
export function nuevoId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${(contador++).toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function crearRegistro(
  a: Alimento, fecha: string, comida: Comida, porcion: string, cantidad: number, id = nuevoId(),
): Registro {
  const gramos = gramosDe(a, porcion, cantidad);
  return { id, fecha, comida, alimentoId: a.id, nombre: a.nombre, porcion, cantidad, gramos, ...nutrientesDe(a, gramos) };
}

/** Quita tildes y pasa a minúsculas para buscar sin importar cómo se escriba. */
export function normalizar(t: string): string {
  return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

/** Busca alimentos: todas las palabras deben aparecer; primero los que empiezan por la búsqueda. */
export function buscar(alimentos: Alimento[], texto: string): Alimento[] {
  const palabras = normalizar(texto).split(/\s+/).filter(Boolean);
  if (!palabras.length) return alimentos;
  const q = palabras.join(' ');
  return alimentos
    .map((a) => ({ a, n: normalizar(a.nombre) }))
    .filter(({ n }) => palabras.every((p) => n.includes(p)))
    .sort((x, y) => Number(!x.n.startsWith(q)) - Number(!y.n.startsWith(q)) || x.n.localeCompare(y.n))
    .map(({ a }) => a);
}

/** Texto corto de la cantidad: "2 × arepa mediana" o "150 g". */
export function textoCantidad(r: Pick<Registro, 'porcion' | 'cantidad' | 'gramos'>): string {
  if (r.porcion === 'g') return `${Math.round(r.gramos)} g`;
  const c = Number.isInteger(r.cantidad) ? r.cantidad : r.cantidad.toLocaleString('es-CO');
  return `${c} × ${r.porcion} · ${Math.round(r.gramos)} g`;
}
