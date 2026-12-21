/** Fecha local en formato AAAA-MM-DD (no usar toISOString: da la fecha en UTC). */
export function aISO(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

export function hoyISO(): string {
  return aISO(new Date());
}

export function deISO(iso: string): Date {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
}

export function sumarDias(iso: string, dias: number): string {
  const d = deISO(iso);
  d.setDate(d.getDate() + dias);
  return aISO(d);
}

export const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];
export const INICIALES_DIA = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/** Días que tiene un mes (mes de 0 a 11). */
export function diasDelMes(mes: number, anio: number): number {
  return new Date(anio, mes + 1, 0).getDate();
}

/** Lunes de la semana de una fecha. */
export function inicioSemana(iso: string): string {
  const d = deISO(iso);
  const desdeLunes = (d.getDay() + 6) % 7;
  return sumarDias(iso, -desdeLunes);
}

/** Los 7 días (lunes a domingo) de la semana de una fecha. */
export function diasSemana(iso: string): string[] {
  const lunes = inicioSemana(iso);
  return Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));
}

/** "diciembre de 2026" */
export function mesYAnio(iso: string): string {
  const d = deISO(iso);
  return `${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

/** "lunes 21 de diciembre" */
export function fechaLarga(iso: string): string {
  const d = deISO(iso);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
}

/** "1 de enero de 1998" */
export function fechaCompleta(iso: string): string {
  const d = deISO(iso);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

export function saludo(hora = new Date().getHours()): string {
  if (hora >= 5 && hora < 12) return 'Buenos días';
  if (hora >= 12 && hora < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

/** Hace cuánto fue una fecha ISO completa (para el último respaldo). */
export function haceCuanto(isoCompleta: string, ahora = new Date()): string {
  const dias = Math.floor((deISO(aISO(ahora)).getTime() - deISO(aISO(new Date(isoCompleta))).getTime()) / 86400000);
  if (dias <= 0) return 'hoy';
  if (dias === 1) return 'ayer';
  return `hace ${dias} días`;
}
