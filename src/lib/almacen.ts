import { esLogo } from './logos';
import type { Alimento, Logo, Perfil, Registro, Tema } from './tipos';

// Los datos se guardan en el almacenamiento del navegador del celular (localStorage).
// Alcanza para años de registros de una persona; si algún día no alcanza, se pasa a IndexedDB.
const CLAVE_PERFIL = 'avocado.perfil';
const CLAVE_TEMA = 'avocado.tema';
const CLAVE_LOGO = 'avocado.logo';
const CLAVE_REGISTROS = 'avocado.registros';
const CLAVE_PROPIOS = 'avocado.alimentosPropios';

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

export function leerTema(): Tema {
  const t = localStorage.getItem(CLAVE_TEMA);
  return t === 'claro' || t === 'oscuro' ? t : 'sistema';
}
export const guardarTema = (t: Tema) => localStorage.setItem(CLAVE_TEMA, t);

export function leerLogo(): Logo {
  const l = localStorage.getItem(CLAVE_LOGO);
  return esLogo(l) ? l : 'clasico';
}
export const guardarLogo = (l: Logo) => localStorage.setItem(CLAVE_LOGO, l);

/** Copia de seguridad: un archivo JSON con todos los datos. */
export interface Respaldo {
  app: 'avocado';
  version: 2;
  fecha: string;
  perfil: Perfil | null;
  registros: Registro[];
  alimentosPropios: Alimento[];
}

export function crearRespaldo(): Respaldo {
  return {
    app: 'avocado', version: 2, fecha: new Date().toISOString(),
    perfil: leerPerfil(), registros: leerRegistros(), alimentosPropios: leerPropios(),
  };
}

export interface DatosRestaurados {
  perfil: Perfil | null;
  registros: Registro[];
  alimentosPropios: Alimento[];
}

/** Lee y revisa un archivo de copia. Acepta copias de la versión 1 (solo perfil) y 2. */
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
  };
}

/** Reemplaza los datos guardados por los de una copia. */
export function aplicarRespaldo(d: DatosRestaurados) {
  guardarPerfil(d.perfil);
  guardarRegistros(d.registros);
  guardarPropios(d.alimentosPropios);
}

const CLAVE_ULTIMA_COPIA = 'avocado.ultimaCopia';
export const leerUltimaCopia = () => localStorage.getItem(CLAVE_ULTIMA_COPIA);
export const guardarUltimaCopia = (iso: string) => localStorage.setItem(CLAVE_ULTIMA_COPIA, iso);
