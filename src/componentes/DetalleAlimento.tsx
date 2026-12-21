import { useState } from 'react';
import { COMIDAS, gramosDe, nutrientesDe } from '../lib/nutricion';
import type { Alimento, Comida, Registro } from '../lib/tipos';

interface Props {
  alimento: Alimento;
  /** Si viene, se está editando un registro existente */
  registro?: Registro;
  comidaInicial?: Comida;
  alConfirmar: (porcion: string, cantidad: number, comida: Comida) => void;
  alEliminar?: () => void;
  alCerrar: () => void;
}

export default function DetalleAlimento({ alimento, registro, comidaInicial, alConfirmar, alEliminar, alCerrar }: Props) {
  const [porcion, setPorcion] = useState(registro?.porcion ?? alimento.porciones[0].nombre);
  const [texto, setTexto] = useState(String(registro?.cantidad ?? 1).replace('.', ','));
  const [comida, setComida] = useState<Comida>(registro?.comida ?? comidaInicial ?? 'almuerzo');

  const cantidad = Number(texto.replace(',', '.'));
  const valida = cantidad > 0 && cantidad <= (porcion === 'g' ? 5000 : 50);
  const gramos = valida ? gramosDe(alimento, porcion, cantidad) : 0;
  const n = nutrientesDe(alimento, gramos);

  const elegirPorcion = (p: string) => {
    if (p === porcion) return;
    // Al pasar a gramos, conserva la cantidad equivalente.
    if (p === 'g') setTexto(String(Math.round(gramos || 100)));
    else if (porcion === 'g') setTexto('1');
    setPorcion(p);
  };

  const paso = porcion === 'g' ? 10 : 0.5;
  const mover = (d: number) => {
    const v = Math.max(paso, Math.round(((valida ? cantidad : 0) + d) * 100) / 100);
    setTexto(String(v).replace('.', ','));
  };

  return (
    <div className="hoja-fondo" onClick={alCerrar}>
      <div className="hoja" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={alimento.nombre}>
        <h3>{alimento.nombre}</h3>

        <div className="chips">
          {alimento.porciones.map((p) => (
            <button key={p.nombre} className={`chip ${porcion === p.nombre ? 'activa' : ''}`} onClick={() => elegirPorcion(p.nombre)}>
              {p.nombre} ({p.gramos} g)
            </button>
          ))}
          <button className={`chip ${porcion === 'g' ? 'activa' : ''}`} onClick={() => elegirPorcion('g')}>gramos</button>
        </div>

        <div className="cantidad">
          <button className="boton-redondo" onClick={() => mover(-paso)} aria-label="Menos">−</button>
          <input
            className="campo"
            inputMode="decimal"
            value={texto}
            onChange={(e) => setTexto(e.target.value.replace(/[^\d.,]/g, ''))}
            aria-label="Cantidad"
          />
          <button className="boton-redondo" onClick={() => mover(paso)} aria-label="Más">+</button>
        </div>
        <p className="suave centro">{porcion === 'g' ? 'gramos' : `${porcion} · ${Math.round(gramos)} g en total`}</p>

        <div className="macros-resumen">
          <div><strong>{Math.round(n.kcal)}</strong><small>kcal</small></div>
          <div><strong>{Math.round(n.proteinas)} g</strong><small>Proteínas</small></div>
          <div><strong>{Math.round(n.carbohidratos)} g</strong><small>Carbos</small></div>
          <div><strong>{Math.round(n.grasas)} g</strong><small>Grasas</small></div>
        </div>

        {registro && (
          <div className="chips">
            {COMIDAS.map((c) => (
              <button key={c.id} className={`chip ${comida === c.id ? 'activa' : ''}`} onClick={() => setComida(c.id)}>
                {c.nombre}
              </button>
            ))}
          </div>
        )}

        <button className="boton-principal" disabled={!valida} onClick={() => alConfirmar(porcion, cantidad, comida)}>
          {registro ? 'Guardar cambios' : 'Agregar'}
        </button>
        {alEliminar && <button className="boton-peligro" onClick={alEliminar}>Quitar del diario</button>}
      </div>
    </div>
  );
}
