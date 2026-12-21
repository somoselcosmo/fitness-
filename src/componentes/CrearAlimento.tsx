import { useState } from 'react';
import { CREADOS_POR_TI } from '../datos/alimentos';
import { entero } from '../lib/formato';
import { nuevoId } from '../lib/nutricion';
import type { Alimento } from '../lib/tipos';
import Hoja from './Hoja';

interface Props {
  nombreInicial?: string;
  alGuardar: (a: Alimento) => void;
  alCerrar: () => void;
}

const num = (s: string) => Number(s.replace(',', '.'));
const soloNumero = (s: string) => s.replace(/[^\d.,]/g, '');

/** Crear un alimento copiando la etiqueta: valores para una porción de X gramos. */
export default function CrearAlimento({ nombreInicial = '', alGuardar, alCerrar }: Props) {
  const [v, setV] = useState({
    nombre: nombreInicial.charAt(0).toUpperCase() + nombreInicial.slice(1),
    porcion: '',
    gramos: '',
    kcal: '',
    proteinas: '',
    carbohidratos: '',
    grasas: '',
  });
  const [intento, setIntento] = useState(false);

  const g = num(v.gramos);
  const macrosKcal = num(v.proteinas || '0') * 4 + num(v.carbohidratos || '0') * 4 + num(v.grasas || '0') * 9;
  const kcal = v.kcal !== '' ? num(v.kcal) : macrosKcal;
  const errores = {
    nombre: !v.nombre.trim() ? 'Escribe el nombre del alimento.' : '',
    gramos: !(g > 0) ? 'Escribe cuántos gramos tiene la porción (sale en la etiqueta).' : '',
    kcal: !(kcal > 0) ? 'Escribe las calorías o los macros.' : '',
  };
  const valido = !errores.nombre && !errores.gramos && !errores.kcal;

  const guardar = () => {
    setIntento(true);
    if (!valido) return;
    const f = 100 / g;
    alGuardar({
      id: `propio-${nuevoId()}`,
      nombre: v.nombre.trim(),
      categoria: CREADOS_POR_TI,
      propio: true,
      kcal: kcal * f,
      proteinas: num(v.proteinas || '0') * f,
      carbohidratos: num(v.carbohidratos || '0') * f,
      grasas: num(v.grasas || '0') * f,
      porciones: [{ nombre: v.porcion.trim() || 'porción', gramos: g }],
    });
  };

  const campo = (clave: keyof typeof v, etiqueta: string, unidad: string, placeholder = '0') => (
    <label className="campo-etiqueta">
      <span>{etiqueta}</span>
      <span className="campo-con-unidad">
        <input
          className="campo"
          inputMode="decimal"
          enterKeyHint={clave === 'grasas' ? 'done' : 'next'}
          value={v[clave]}
          placeholder={placeholder}
          onChange={(e) => setV({ ...v, [clave]: soloNumero(e.target.value) })}
        />
        <span>{unidad}</span>
      </span>
    </label>
  );

  return (
    <Hoja
      titulo="Crear alimento"
      subtitulo="Copia los datos de la etiqueta para una porción."
      alCerrar={alCerrar}
      pie={<button className="boton-principal" onClick={guardar}>Guardar alimento</button>}
    >
      <form
        className="formulario"
        onSubmit={(e) => {
          e.preventDefault();
          guardar();
        }}
        // "Siguiente" en el teclado pasa al próximo campo; en el último, guarda.
        onKeyDown={(e) => {
          if (e.key !== 'Enter' || !(e.target instanceof HTMLInputElement)) return;
          e.preventDefault();
          const campos = [...e.currentTarget.querySelectorAll('input')];
          const i = campos.indexOf(e.target);
          if (i < campos.length - 1) campos[i + 1].focus();
          else {
            e.target.blur();
            guardar();
          }
        }}
      >
        <label className="campo-etiqueta">
          <span>Nombre</span>
          <input
            className="campo"
            value={v.nombre}
            enterKeyHint="next"
            autoCapitalize="sentences"
            placeholder="Ej. Proteína en polvo"
            onChange={(e) => setV({ ...v, nombre: e.target.value })}
          />
          {intento && errores.nombre && <small className="error">{errores.nombre}</small>}
        </label>

        <div className="dos-columnas">
          <label className="campo-etiqueta">
            <span>Porción</span>
            <input
              className="campo"
              value={v.porcion}
              enterKeyHint="next"
              placeholder="scoop, paquete…"
              onChange={(e) => setV({ ...v, porcion: e.target.value })}
            />
          </label>
          {campo('gramos', 'Peso de la porción', 'g', '30')}
        </div>
        {intento && errores.gramos && <small className="error">{errores.gramos}</small>}

        <div className="dos-columnas">
          {campo('kcal', 'Calorías', 'kcal', macrosKcal > 0 ? entero(macrosKcal) : '0')}
          {campo('proteinas', 'Proteínas', 'g')}
          {campo('carbohidratos', 'Carbohidratos', 'g')}
          {campo('grasas', 'Grasas', 'g')}
        </div>
        {v.kcal === '' && macrosKcal > 0 && (
          <p className="nota">Si no pones las calorías, las calculamos con los macros: {entero(macrosKcal)} kcal.</p>
        )}
        {intento && errores.kcal && <small className="error">{errores.kcal}</small>}
      </form>
    </Hoja>
  );
}
