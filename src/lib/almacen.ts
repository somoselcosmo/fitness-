import type { Perfil, Tema } from './tipos';

// Por ahora los datos se guardan en el almacenamiento del navegador del celular
// (localStorage). Cuando haya diario de comidas pasaremos a IndexedDB.
const CLAVE_PERFIL = 'avocado.perfil';
const CLAVE_TEMA = 'avocado.tema';

export function leerPerfil(): Perfil | null {
  try {
    const crudo = localStorage.getItem(CLAVE_PERFIL);
    return crudo ? (JSON.parse(crudo) as Perfil) : null;
  } catch {
    return null;
  }
}

export function guardarPerfil(p: Perfil | null) {
  if (p) localStorage.setItem(CLAVE_PERFIL, JSON.stringify(p));
  else localStorage.removeItem(CLAVE_PERFIL);
}

export function leerTema(): Tema {
  const t = localStorage.getItem(CLAVE_TEMA);
  return t === 'claro' || t === 'oscuro' ? t : 'sistema';
}

export function guardarTema(t: Tema) {
  localStorage.setItem(CLAVE_TEMA, t);
}

/** Copia de seguridad: un archivo JSON con todos los datos. */
export interface Respaldo {
  app: 'avocado';
  version: 1;
  fecha: string;
  perfil: Perfil | null;
}

export function crearRespaldo(): Respaldo {
  return { app: 'avocado', version: 1, fecha: new Date().toISOString(), perfil: leerPerfil() };
}

export function restaurarRespaldo(texto: string): Perfil | null {
  const datos = JSON.parse(texto) as Partial<Respaldo>;
  if (datos.app !== 'avocado') throw new Error('El archivo no es un respaldo de Avocado.');
  guardarPerfil(datos.perfil ?? null);
  return datos.perfil ?? null;
}
