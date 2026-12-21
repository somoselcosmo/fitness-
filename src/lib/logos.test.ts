import { describe, expect, it } from 'vitest';
import { esLogo, LOGOS, rutaLogo } from './logos';

describe('logos', () => {
  it('reconoce solo los logos que existen', () => {
    expect(LOGOS.map((l) => l.id)).toEqual(['clasico', 'linea', 'hoja']);
    expect(esLogo('linea')).toBe(true);
    expect(esLogo('hoja')).toBe(true);
    expect(esLogo('otro')).toBe(false);
    expect(esLogo(null)).toBe(false);
  });
  it('ruta del dibujo de cada logo', () => {
    expect(rutaLogo('hoja')).toMatch(/logos\/hoja\.svg$/);
  });
});
