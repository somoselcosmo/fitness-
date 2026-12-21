import { calcularMeta } from '../lib/calculos';
import { hoyISO, nombreDia, sumarDias } from '../lib/fechas';
import { COMIDAS, nuevoId, sumar, textoCantidad } from '../lib/nutricion';
import type { Comida, Perfil, Registro } from '../lib/tipos';
import { formatoNumero } from './textos';

interface Props {
  perfil: Perfil;
  fecha: string;
  alCambiarFecha: (f: string) => void;
  registros: Registro[];
  alAgregar: (c: Comida) => void;
  alEditar: (r: Registro) => void;
  alCopiar: (r: Registro[]) => void;
}

export default function Hoy({ perfil, fecha, alCambiarFecha, registros, alAgregar, alEditar, alCopiar }: Props) {
  const meta = calcularMeta(perfil);
  const delDia = registros.filter((r) => r.fecha === fecha);
  const total = sumar(delDia);
  const ayer = sumarDias(fecha, -1);

  const copiarDeAyer = (c: Comida) => {
    const previos = registros.filter((r) => r.fecha === ayer && r.comida === c);
    alCopiar(previos.map((r) => ({ ...r, id: nuevoId(), fecha })));
  };

  return (
    <>
      <header className="encabezado">
        <h1>Hola, {perfil.nombre}</h1>
        <div className="selector-fecha">
          <button className="flecha" onClick={() => alCambiarFecha(sumarDias(fecha, -1))} aria-label="Día anterior">‹</button>
          <button className="fecha-actual" onClick={() => alCambiarFecha(hoyISO())}>{nombreDia(fecha)}</button>
          <button className="flecha" onClick={() => alCambiarFecha(sumarDias(fecha, 1))} aria-label="Día siguiente">›</button>
        </div>
      </header>

      <section className="tarjeta centro">
        <Anillo consumido={total.kcal} meta={meta.kcal} />
        <div className="macros">
          <BarraMacro nombre="Proteínas" clase="proteina" valor={total.proteinas} meta={meta.proteinasG} />
          <BarraMacro nombre="Carbohidratos" clase="carbo" valor={total.carbohidratos} meta={meta.carbohidratosG} />
          <BarraMacro nombre="Grasas" clase="grasa" valor={total.grasas} meta={meta.grasasG} />
        </div>
      </section>

      <section className="comidas">
        {COMIDAS.map((c) => {
          const lista = delDia.filter((r) => r.comida === c.id);
          const kcal = sumar(lista).kcal;
          const hayAyer = registros.some((r) => r.fecha === ayer && r.comida === c.id);
          return (
            <div key={c.id} className="tarjeta comida">
              <div className="comida-cabeza">
                <div>
                  <strong>{c.nombre}</strong>
                  <small className="suave">{formatoNumero(Math.round(kcal))} kcal</small>
                </div>
                <button className="boton-mas" onClick={() => alAgregar(c.id)} aria-label={`Agregar a ${c.nombre}`}>+</button>
              </div>
              {lista.length > 0 && (
                <ul className="lista-registros">
                  {lista.map((r) => (
                    <li key={r.id}>
                      <button onClick={() => alEditar(r)}>
                        <span>
                          {r.nombre}
                          <small className="suave">{textoCantidad(r)}</small>
                        </span>
                        <span className="kcal">{formatoNumero(Math.round(r.kcal))}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {lista.length === 0 && hayAyer && (
                <button className="boton-texto copiar" onClick={() => copiarDeAyer(c.id)}>
                  Copiar {c.nombre.toLowerCase()} del día anterior
                </button>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
}

function Anillo({ consumido, meta }: { consumido: number; meta: number }) {
  const r = 80;
  const circ = 2 * Math.PI * r;
  const fraccion = Math.min(consumido / meta, 1);
  const restan = Math.round(meta - consumido);
  return (
    <div className="anillo">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r={r} className="anillo-fondo" />
        <circle
          cx="100" cy="100" r={r}
          className={`anillo-valor ${restan < 0 ? 'excedido' : ''}`}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - fraccion)}
          transform="rotate(-90 100 100)"
        />
      </svg>
      <div className="anillo-texto">
        <strong>{formatoNumero(Math.abs(restan))}</strong>
        <small>{restan >= 0 ? 'kcal restantes' : 'kcal de más'}</small>
        <small className="suave">{formatoNumero(Math.round(consumido))} de {formatoNumero(meta)}</small>
      </div>
    </div>
  );
}

function BarraMacro({ nombre, clase, valor, meta }: { nombre: string; clase: string; valor: number; meta: number }) {
  const v = Math.round(valor);
  return (
    <div className="macro">
      <div className="macro-fila">
        <span>{nombre}</span>
        <span className={v > meta ? 'excedido-texto' : 'suave'}>{v} / {meta} g</span>
      </div>
      <div className="barra">
        <div className={`barra-relleno ${clase}`} style={{ width: `${Math.min((valor / meta) * 100, 100)}%` }} />
      </div>
    </div>
  );
}
