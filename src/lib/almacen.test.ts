import { describe, expect, it } from 'vitest';
import { contenidoCopia, leerRespaldo } from './almacen';

describe('copias de seguridad', () => {
  it('lee el agua de una copia nueva y descarta días dañados', () => {
    const d = leerRespaldo(JSON.stringify({
      app: 'avocado', version: 3, perfil: null, registros: [], alimentosPropios: [],
      agua: { '2026-12-21': 2000, '2026-12-22': 750, 'mal': 500, '2026-12-23': -250, '2026-12-24': 'mucha' },
    }));
    expect(d.agua).toEqual({ '2026-12-21': 2000, '2026-12-22': 750 });
  });
  it('una copia de antes (versión 2) se lee sin agua', () => {
    const d = leerRespaldo(JSON.stringify({ app: 'avocado', version: 2, perfil: null, registros: [], alimentosPropios: [] }));
    expect(d.agua).toEqual({});
  });
  it('rechaza archivos que no son de Avocado', () => {
    expect(() => leerRespaldo('{"app":"otra"}')).toThrow('Ese archivo no es una copia de Avocado.');
    expect(() => leerRespaldo('no es json')).toThrow(/No se pudo leer el archivo/);
  });
  it('dice qué trae la copia', () => {
    const r = { id: 'r1' } as never;
    expect(contenidoCopia({ perfil: null, registros: [r, r], alimentosPropios: [], agua: {} })).toBe('2 alimentos anotados y 0 creados por ti');
    expect(contenidoCopia({ perfil: null, registros: [r], alimentosPropios: [r], agua: { '2026-12-22': 500 } }))
      .toBe('1 alimento anotado, 1 creado por ti y el agua de 1 día');
  });
});
