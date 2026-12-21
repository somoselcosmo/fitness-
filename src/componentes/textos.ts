import type { Actividad, Objetivo } from '../lib/tipos';

export const ACTIVIDADES: { valor: Actividad; titulo: string; detalle: string }[] = [
  { valor: 'sedentario', titulo: 'Sedentario', detalle: 'Oficina, poco movimiento' },
  { valor: 'ligero', titulo: 'Ligero', detalle: 'Ejercicio 1–3 días por semana' },
  { valor: 'moderado', titulo: 'Moderado', detalle: 'Ejercicio 3–5 días por semana' },
  { valor: 'activo', titulo: 'Activo', detalle: 'Ejercicio 6–7 días por semana' },
  { valor: 'muy_activo', titulo: 'Muy activo', detalle: 'Trabajo físico + entrenamiento' },
];

export const OBJETIVOS: { valor: Objetivo; titulo: string; detalle: string }[] = [
  { valor: 'bajar', titulo: 'Bajar grasa', detalle: 'Comer un poco menos de lo que gastas' },
  { valor: 'mantener', titulo: 'Mantener', detalle: 'Comer lo mismo que gastas' },
  { valor: 'subir', titulo: 'Subir de peso', detalle: 'Comer un poco más de lo que gastas, para ganar peso y músculo' },
];

export const formatoNumero = (n: number) => n.toLocaleString('es-CO');
