export type Sexo = 'hombre' | 'mujer';
export type Actividad = 'sedentario' | 'ligero' | 'moderado' | 'activo' | 'muy_activo';
export type Objetivo = 'bajar' | 'mantener' | 'subir';
export type Tema = 'sistema' | 'claro' | 'oscuro';
/** Logos que se pueden escoger en Ajustes (sus íconos están en public/logos/). */
export type Logo = 'clasico' | 'linea' | 'hoja';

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
  /** La meta que sale de la fórmula (aunque haya una meta a mano) */
  calculadaKcal: number;
  /** true si se subió la meta al mínimo de seguridad */
  minimoAplicado: boolean;
  /** true si la persona puso la meta a mano */
  manual: boolean;
  kcal: number;
  proteinasG: number;
  grasasG: number;
  carbohidratosG: number;
}

export interface Porcion {
  nombre: string;
  gramos: number;
}

/** Valores nutricionales por 100 g. */
export interface Alimento {
  id: string;
  nombre: string;
  categoria: string;
  kcal: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
  porciones: Porcion[];
  /** true si lo creó la persona */
  propio?: boolean;
}

export type Comida = 'desayuno' | 'almuerzo' | 'cena' | 'snacks';

export interface Nutrientes {
  kcal: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
}

/** Un alimento anotado en el diario. Guarda una copia de los valores para que el historial no cambie. */
export interface Registro extends Nutrientes {
  id: string;
  /** AAAA-MM-DD */
  fecha: string;
  comida: Comida;
  alimentoId: string;
  nombre: string;
  /** Nombre de la porción, o "g" si se anotó en gramos */
  porcion: string;
  cantidad: number;
  gramos: number;
}
