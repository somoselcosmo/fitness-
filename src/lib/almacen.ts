import type { Alimento, Perfil, Registro, Tema } from './tipos';

// Los datos se guardan en el almacenamiento del navegador del celular (localStorage).
// Alcanza para años de registros de una persona; si algún día no alcanza, se pasa a IndexedDB.
const CLAVE_PERFIL = 'avocado.perfil';
const CLAVE_TEMA = 'avocado.tema';
const CLAVE_REGISTROS = 'avocado.registros';
const CLAVE_PROPIOS = 'avocado.alimentosPropios';
const CLAVE_AGUA = 'avocado.agua';

function leer<T>(clave: string, porDefecto: T): T {
  try {
    const crudo = localStorage.getItem(clave);
    return crudo ? (JSON.parse(crudo) as T) : porDefecto;
  } catch {
    return porDefecto;
  }
}

function escribir(clave: string, valor: unknown) {
  if (valor === null || valor === undefined) localStorage.removeItem(clave);
  else localStorage.setItem(clave, JSON.stringify(valor));
}

export const leerPerfil = () => leer<Perfil | null>(CLAVE_PERFIL, null);
export const guardarPerfil = (p: Perfil | null) => escribir(CLAVE_PERFIL, p);

export const leerRegistros = () => leer<Registro[]>(CLAVE_REGISTROS, []);
export const guardarRegistros = (r: Registro[]) => escribir(CLAVE_REGISTROS, r);

export const leerPropios = () => leer<Alimento[]>(CLAVE_PROPIOS, []);
export const guardarPropios = (a: Alimento[]) => escribir(CLAVE_PROPIOS, a);

/** Agua tomada cada día, en ml: { "2026-12-22": 1500 }. Los días sin agua no aparecen. */
export type Agua = Record<string, number>;

/** Deja solo los días con una cantidad válida (por si el dato viene dañado o de otra versión). */
function limpiarAgua(valor: unknown): Agua {
  const agua: Agua = {};
  if (valor && typeof valor === 'object' && !Array.isArray(valor)) {
    for (const [fecha, ml] of Object.entries(valor)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(fecha) && typeof ml === 'number' && Number.isFinite(ml) && ml > 0) agua[fecha] = ml;
    }
  }
  return agua;
}

export const leerAgua = () => limpiarAgua(leer<unknown>(CLAVE_AGUA, {}));
export const guardarAgua = (a: Agua) => escribir(CLAVE_AGUA, Object.keys(a).length > 0 ? a : null);

export function leerTema(): Tema {
  const t = localStorage.getItem(CLAVE_TEMA);
  return t === 'claro' || t === 'oscuro' ? t : 'sistema';
}
export const guardarTema = (t: Tema) => localStorage.setItem(CLAVE_TEMA, t);

/** Copia de seguridad: un archivo JSON con todos los datos. */
export interface Respaldo {
  app: 'avocado';
  version: 3;
  fecha: string;
  perfil: Perfil | null;
  registros: Registro[];
  alimentosPropios: Alimento[];
  agua: Agua;
}

export function crearRespaldo(): Respaldo {
  return {
    app: 'avocado', version: 3, fecha: new Date().toISOString(),
    perfil: leerPerfil(), registros: leerRegistros(), alimentosPropios: leerPropios(), agua: leerAgua(),
  };
}

export interface DatosRestaurados {
  perfil: Perfil | null;
  registros: Registro[];
  alimentosPropios: Alimento[];
  agua: Agua;
}

/** Lee y revisa un archivo de copia. Acepta copias de la versión 1 (solo perfil), 2 (sin agua) y 3. */
export function leerRespaldo(texto: string): DatosRestaurados {
  let datos: Partial<Respaldo>;
  try {
    datos = JSON.parse(texto) as Partial<Respaldo>;
  } catch {
    throw new Error('No se pudo leer el archivo. Elige el archivo .json que guardó Avocado.');
  }
  if (datos?.app !== 'avocado') throw new Error('Ese archivo no es una copia de Avocado.');
  return {
    perfil: datos.perfil ?? null,
    registros: Array.isArray(datos.registros) ? datos.registros : [],
    alimentosPropios: Array.isArray(datos.alimentosPropios) ? datos.alimentosPropios : [],
    agua: limpiarAgua(datos.agua),
  };
}

/** Qué trae una copia: "12 alimentos anotados, 2 creados por ti y el agua de 5 días". */
export function contenidoCopia(d: DatosRestaurados): string {
  const n = d.registros.length;
  const m = d.alimentosPropios.length;
  const dias = Object.keys(d.agua).length;
  const partes = [`${n} ${n === 1 ? 'alimento anotado' : 'alimentos anotados'}`, `${m} ${m === 1 ? 'creado' : 'creados'} por ti`];
  if (dias > 0) partes.push(`el agua de ${dias} ${dias === 1 ? 'día' : 'días'}`);
  return `${partes.slice(0, -1).join(', ')} y ${partes[partes.length - 1]}`;
}

/** Reemplaza los datos guardados por los de una copia. */
export function aplicarRespaldo(d: DatosRestaurados) {
  guardarPerfil(d.perfil);
  guardarRegistros(d.registros);
  guardarPropios(d.alimentosPropios);
  guardarAgua(d.agua);
}

const CLAVE_ULTIMA_COPIA = 'avocado.ultimaCopia';
export const leerUltimaCopia = () => localStorage.getItem(CLAVE_ULTIMA_COPIA);
export const guardarUltimaCopia = (iso: string) => localStorage.setItem(CLAVE_ULTIMA_COPIA, iso);
