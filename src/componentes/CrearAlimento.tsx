import { useState } from 'react';
import { nuevoId } from '../lib/nutricion';
import type { Alimento } from '../lib/tipos';

interface Props {
  nombreInicial?: string;
  alGuardar: (a: Alimento) => void;
  alCerrar: () => void;
}

/** Crear un alimento con los datos de la etiqueta: valores por una porción de X gramos. */
export default function CrearAlimento({ nombreInicial = '', alGuardar, alCerrar }: Props) {
  const [v, setV] = useState({
    nombre: nombreInicial.charAt(0).toUpperCase() + nombreInicial.slice(1),
    porcion: 'porción', gramos: '100', kcal: '', proteinas: '', carbohidratos: '', grasas: '',
  });
  const num = (s: string) => Number(s.replace(',', '.'));
  const g = num(v.gramos);
  const valido = v.nombre.trim() && v.porcion.trim() && g > 0 && v.kcal !== '' && num(v.kcal) >= 0;

  const campo = (clave: keyof typeof v, etiqueta: string, decimal = true) => (
    <label className="fila">
      <span>{etiqueta}</span>
      <input
        className="campo pequeno"
        inputMode={decimal ? 'decimal' : 'text'}
        value={v[clave]}
        placeholder={decimal ? '0' : ''}
        onChange={(e) => setV({ ...v, [clave]: decimal ? e.target.value.replace(/[^\d.,]/g, '') : e.target.value })}
      />
    </label>
  );

  const guardar = () => {
    const f = 100 / g;
    alGuardar({
      id: `propio-${nuevoId()}`,
      nombre: v.nombre.trim(),
      categoria: 'Mis alimentos',
      propio: true,
      kcal: num(v.kcal) * f,
      proteinas: num(v.proteinas || '0') * f,
      carbohidratos: num(v.carbohidratos || '0') * f,
      grasas: num(v.grasas || '0') * f,
      porciones: [{ nombre: v.porcion.trim(), gramos: g }],
    });
  };

  return (
    <div className="hoja-fondo" onClick={alCerrar}>
      <div className="hoja" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Crear alimento">
        <h3>Crear alimento</h3>
        <p className="suave">Copia los datos de la etiqueta, para una porción.</p>
        <label className="fila">
          <span>Nombre</span>
          <input className="campo pequeno izquierda" value={v.nombre} onChange={(e) => setV({ ...v, nombre: e.target.value })} />
        </label>
        {campo('porcion', 'Porción (ej. paquete)', false)}
        {campo('gramos', 'Gramos de la porción')}
        {campo('kcal', 'Calorías (kcal)')}
        {campo('proteinas', 'Proteínas (g)')}
        {campo('carbohidratos', 'Carbohidratos (g)')}
        {campo('grasas', 'Grasas (g)')}
        <button className="boton-principal" disabled={!valido} onClick={guardar}>Guardar</button>
      </div>
    </div>
  );
}
