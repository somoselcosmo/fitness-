export type Sexo = 'hombre' | 'mujer';
export type Actividad = 'sedentario' | 'ligero' | 'moderado' | 'activo' | 'muy_activo';
export type Objetivo = 'bajar' | 'mantener' | 'subir';
export type Tema = 'sistema' | 'claro' | 'oscuro';

export interface Perfil {
  nombre: string;
  sexo: Sexo;
  /** Fecha de nacimiento en formato AAAA-MM-DD */
  nacimiento: string;
  alturaCm: number;
  pesoKg: number;
  actividad: Actividad;
  objetivo: Objetivo;
  /** Si la persona fija su meta a mano, se usa en vez del cálculo */
  metaManualKcal?: number;
}

export interface Meta {
  tmb: number;
  gasto: number;
  kcal: number;
  proteinasG: number;
  grasasG: number;
  carbohidratosG: number;
}
