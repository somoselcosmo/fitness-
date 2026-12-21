import { describe, expect, it } from 'vitest';
import { ALIMENTOS, GRUPOS_EN_ORDEN } from '../datos/alimentos';
import { buscar, crearRegistro, gramosDe, normalizar, sumar } from './nutricion';
import { sumarDias, aISO } from './fechas';

const arepa = ALIMENTOS.find((a) => a.id === 'arepa-blanca')!;

describe('base de alimentos', () => {
  it('ids únicos', () => {
    expect(new Set(ALIMENTOS.map((a) => a.id)).size).toBe(ALIMENTOS.length);
  });
  it('cada grupo tiene su lugar en los filtros de Agregar', () => {
    const sinLugar = [...new Set(ALIMENTOS.map((a) => a.categoria))].filter((g) => !GRUPOS_EN_ORDEN.includes(g));
    expect(sinLugar).toEqual([]);
  });
  it('cada alimento tiene al menos una porción', () => {
    for (const a of ALIMENTOS) expect(a.porciones.length, a.nombre).toBeGreaterThan(0);
  });
  it('las calorías cuadran con los macros (±25 %)', () => {
    // La cerveza se salta: el alcohol aporta 7 kcal/g y no es un macro.
    const malos = ALIMENTOS.filter((a) => a.kcal >= 20 && a.id !== 'cerveza')
      .map((a) => ({ a, calc: a.proteinas * 4 + a.carbohidratos * 4 + a.grasas * 9 }))
      .filter(({ a, calc }) => Math.abs(calc - a.kcal) / a.kcal >= 0.25)
      .map(({ a, calc }) => `${a.nombre}: ${a.kcal} vs ${calc.toFixed(0)}`);
    expect(malos).toEqual([]);
  });
});

describe('registro', () => {
  it('calcula gramos y nutrientes por porción', () => {
    const r = crearRegistro(arepa, '2026-12-21', 'desayuno', 'arepa mediana', 2);
    expect(r.gramos).toBe(120);
    expect(r.kcal).toBeCloseTo(240);
  });
  it('acepta gramos directos', () => {
    expect(gramosDe(arepa, 'g', 75)).toBe(75);
  });
  it('suma nutrientes', () => {
    const r = crearRegistro(arepa, '2026-12-21', 'desayuno', 'g', 100);
    expect(sumar([r, r]).kcal).toBeCloseTo(400);
  });
});

describe('buscar', () => {
  it('sin tildes ni mayúsculas', () => {
    expect(normalizar('Chócolo')).toBe('chocolo');
    expect(buscar(ALIMENTOS, 'chocolo').map((a) => a.id)).toContain('arepa-chocolo');
    expect(buscar(ALIMENTOS, 'BUÑUELO')[0].id).toBe('bunuelo');
  });
  it('varias palabras', () => {
    expect(buscar(ALIMENTOS, 'arepa queso').map((a) => a.id)).toEqual(['arepa-queso']);
  });
  it('prioriza los que empiezan por la búsqueda', () => {
    expect(buscar(ALIMENTOS, 'arroz')[0].nombre.startsWith('Arroz')).toBe(true);
  });
});

describe('utilidades', () => {
  it('fechas locales', () => {
    expect(sumarDias('2026-12-31', 1)).toBe('2027-01-01');
    expect(aISO(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('alimentos para entrenar', () => {
  it('se encuentran la proteína, el batido y la creatina', () => {
    expect(buscar(ALIMENTOS, 'proteina').map((a) => a.id)).toEqual(expect.arrayContaining(['proteina-whey', 'batido-proteina']));
    expect(buscar(ALIMENTOS, 'batido')[0].id).toBe('batido-proteina');
    expect(buscar(ALIMENTOS, 'creatina')[0].id).toBe('creatina');
    expect(buscar(ALIMENTOS, 'mani').map((a) => a.id)).toEqual(expect.arrayContaining(['mani', 'mantequilla-mani']));
  });
  it('un scoop de proteína da unas 120 kcal y 23 g de proteína', () => {
    const whey = ALIMENTOS.find((a) => a.id === 'proteina-whey')!;
    const r = crearRegistro(whey, '2026-12-21', 'snacks', 'scoop', 1);
    expect(r.kcal).toBeCloseTo(120);
    expect(r.proteinas).toBeCloseTo(23.4);
  });
  it('la creatina se puede anotar aunque no tenga calorías', () => {
    const creatina = ALIMENTOS.find((a) => a.id === 'creatina')!;
    expect(crearRegistro(creatina, '2026-12-21', 'desayuno', 'porción', 1).kcal).toBe(0);
  });
});
