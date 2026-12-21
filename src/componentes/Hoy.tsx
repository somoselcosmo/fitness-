import { calcularMeta } from '../lib/calculos';
import type { Perfil } from '../lib/tipos';
import { formatoNumero } from './textos';

const COMIDAS = ['Desayuno', 'Almuerzo', 'Cena', 'Snacks'];

export default function Hoy({ perfil }: { perfil: Perfil }) {
  const meta = calcularMeta(perfil);
  // Etapa 1: aún no se registran comidas, así que lo consumido es 0.
  const consumido = { kcal: 0, proteinasG: 0, carbohidratosG: 0, grasasG: 0 };
  const fecha = new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <>
      <header className="encabezado">
        <p className="suave capital">{fecha}</p>
        <h1>Hola, {perfil.nombre}</h1>
      </header>

      <section className="tarjeta centro">
        <Anillo consumido={consumido.kcal} meta={meta.kcal} />
        <div className="macros">
          <BarraMacro nombre="Proteínas" clase="proteina" valor={consumido.proteinasG} meta={meta.proteinasG} />
          <BarraMacro nombre="Carbohidratos" clase="carbo" valor={consumido.carbohidratosG} meta={meta.carbohidratosG} />
          <BarraMacro nombre="Grasas" clase="grasa" valor={consumido.grasasG} meta={meta.grasasG} />
        </div>
      </section>

      <section className="comidas">
        {COMIDAS.map((c) => (
          <div key={c} className="tarjeta comida">
            <div>
              <strong>{c}</strong>
              <small className="suave">0 kcal</small>
            </div>
            <button className="boton-mas" disabled title="Disponible en la etapa 2" aria-label={`Agregar a ${c}`}>+</button>
          </div>
        ))}
        <p className="nota centro">El registro de comidas llega en la etapa 2.</p>
      </section>
    </>
  );
}

function Anillo({ consumido, meta }: { consumido: number; meta: number }) {
  const r = 80;
  const circ = 2 * Math.PI * r;
  const fraccion = Math.min(consumido / meta, 1);
  const restan = meta - consumido;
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
        <small className="suave">Meta {formatoNumero(meta)}</small>
      </div>
    </div>
  );
}

function BarraMacro({ nombre, clase, valor, meta }: { nombre: string; clase: string; valor: number; meta: number }) {
  return (
    <div className="macro">
      <div className="macro-fila">
        <span>{nombre}</span>
        <span className="suave">{valor} / {meta} g</span>
      </div>
      <div className="barra">
        <div className={`barra-relleno ${clase}`} style={{ width: `${Math.min((valor / meta) * 100, 100)}%` }} />
      </div>
    </div>
  );
}
