import { useState } from 'react';
import { calcularMeta } from '../lib/calculos';
import { hoyISO } from '../lib/fechas';
import type { Actividad, Objetivo, Perfil, Sexo } from '../lib/tipos';
import { ACTIVIDADES, OBJETIVOS, formatoNumero } from './textos';

interface Props {
  alTerminar: (p: Perfil) => void;
}

type Borrador = {
  nombre: string;
  sexo?: Sexo;
  nacimiento: string;
  alturaCm: string;
  pesoKg: string;
  actividad?: Actividad;
  objetivo?: Objetivo;
};

const PASOS = ['inicio', 'nombre', 'sexo', 'nacimiento', 'altura', 'peso', 'actividad', 'objetivo', 'resumen'] as const;

export default function Bienvenida({ alTerminar }: Props) {
  const [paso, setPaso] = useState(0);
  const [b, setB] = useState<Borrador>({ nombre: '', nacimiento: '', alturaCm: '', pesoKg: '' });
  const actual = PASOS[paso];
  const siguiente = () => setPaso((p) => Math.min(p + 1, PASOS.length - 1));
  const atras = () => setPaso((p) => Math.max(p - 1, 0));
  const poner = (cambio: Partial<Borrador>, avanzar = false) => {
    setB((x) => ({ ...x, ...cambio }));
    if (avanzar) siguiente();
  };

  const altura = Number(b.alturaCm);
  const peso = Number(b.pesoKg.replace(',', '.'));
  const hoy = hoyISO();

  const valido: Record<(typeof PASOS)[number], boolean> = {
    inicio: true,
    nombre: b.nombre.trim().length > 0,
    sexo: !!b.sexo,
    nacimiento: !!b.nacimiento && b.nacimiento < hoy && b.nacimiento > '1900-01-01',
    altura: altura >= 100 && altura <= 250,
    peso: peso >= 30 && peso <= 300,
    actividad: !!b.actividad,
    objetivo: !!b.objetivo,
    resumen: true,
  };

  const perfil: Perfil | null =
    b.sexo && b.actividad && b.objetivo
      ? {
          nombre: b.nombre.trim(),
          sexo: b.sexo,
          nacimiento: b.nacimiento,
          alturaCm: altura,
          pesoKg: peso,
          actividad: b.actividad,
          objetivo: b.objetivo,
        }
      : null;

  return (
    <div className="bienvenida">
      {paso > 0 && (
        <div className="bienvenida-arriba">
          <button className="boton-texto" onClick={atras}>← Atrás</button>
          <div className="pasos">
            <div className="pasos-relleno" style={{ width: `${(paso / (PASOS.length - 1)) * 100}%` }} />
          </div>
        </div>
      )}

      <div className="bienvenida-cuerpo">
        {actual === 'inicio' && (
          <>
            <img src={`${import.meta.env.BASE_URL}icono.svg`} alt="" className="logo-grande" />
            <h1>Avocado</h1>
            <p className="suave">Calcula cuánto debes comer y sigue tu progreso. Todo se guarda solo en tu celular.</p>
          </>
        )}

        {actual === 'nombre' && (
          <>
            <h2>¿Cómo te llamas?</h2>
            <input
              className="campo"
              autoFocus
              value={b.nombre}
              onChange={(e) => poner({ nombre: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && valido.nombre && siguiente()}
              placeholder="Tu nombre"
            />
          </>
        )}

        {actual === 'sexo' && (
          <>
            <h2>Sexo</h2>
            <p className="suave">Se usa en la fórmula para calcular tu gasto de energía.</p>
            <div className="opciones">
              {(['hombre', 'mujer'] as Sexo[]).map((s) => (
                <button key={s} className={`opcion ${b.sexo === s ? 'activa' : ''}`} onClick={() => poner({ sexo: s }, true)}>
                  {s === 'hombre' ? 'Hombre' : 'Mujer'}
                </button>
              ))}
            </div>
          </>
        )}

        {actual === 'nacimiento' && (
          <>
            <h2>¿Cuándo naciste?</h2>
            <input
              className="campo"
              type="date"
              max={hoy}
              value={b.nacimiento}
              onChange={(e) => poner({ nacimiento: e.target.value })}
            />
          </>
        )}

        {actual === 'altura' && (
          <>
            <h2>¿Cuánto mides?</h2>
            <div className="campo-unidad">
              <input
                className="campo"
                autoFocus
                inputMode="numeric"
                value={b.alturaCm}
                onChange={(e) => poner({ alturaCm: e.target.value.replace(/\D/g, '') })}
                placeholder="170"
              />
              <span>cm</span>
            </div>
          </>
        )}

        {actual === 'peso' && (
          <>
            <h2>¿Cuánto pesas hoy?</h2>
            <div className="campo-unidad">
              <input
                className="campo"
                autoFocus
                inputMode="decimal"
                value={b.pesoKg}
                onChange={(e) => poner({ pesoKg: e.target.value.replace(/[^\d.,]/g, '') })}
                placeholder="65"
              />
              <span>kg</span>
            </div>
          </>
        )}

        {actual === 'actividad' && (
          <>
            <h2>¿Qué tan activo eres?</h2>
            <div className="opciones columna">
              {ACTIVIDADES.map((a) => (
                <button key={a.valor} className={`opcion ${b.actividad === a.valor ? 'activa' : ''}`} onClick={() => poner({ actividad: a.valor }, true)}>
                  <strong>{a.titulo}</strong>
                  <small>{a.detalle}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {actual === 'objetivo' && (
          <>
            <h2>¿Cuál es tu objetivo?</h2>
            <div className="opciones columna">
              {OBJETIVOS.map((o) => (
                <button key={o.valor} className={`opcion ${b.objetivo === o.valor ? 'activa' : ''}`} onClick={() => poner({ objetivo: o.valor }, true)}>
                  <strong>{o.titulo}</strong>
                  <small>{o.detalle}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {actual === 'resumen' && perfil && <Resumen perfil={perfil} />}
      </div>

      <div className="bienvenida-abajo">
        {actual === 'resumen' && perfil ? (
          <button className="boton-principal" onClick={() => alTerminar(perfil)}>Empezar</button>
        ) : (
          !['sexo', 'actividad', 'objetivo'].includes(actual) && (
            <button className="boton-principal" disabled={!valido[actual]} onClick={siguiente}>
              {actual === 'inicio' ? 'Comenzar' : 'Siguiente'}
            </button>
          )
        )}
      </div>
    </div>
  );
}

function Resumen({ perfil }: { perfil: Perfil }) {
  const m = calcularMeta(perfil);
  return (
    <>
      <h2>¡Listo, {perfil.nombre}!</h2>
      <p className="suave">Tu meta diaria es</p>
      <p className="cifra-grande">{formatoNumero(m.kcal)} <span>kcal</span></p>
      <div className="macros-resumen">
        <div><strong>{m.proteinasG} g</strong><small>Proteínas</small></div>
        <div><strong>{m.carbohidratosG} g</strong><small>Carbohidratos</small></div>
        <div><strong>{m.grasasG} g</strong><small>Grasas</small></div>
      </div>
      <p className="nota">
        Tu cuerpo gasta unas {formatoNumero(m.gasto)} kcal al día. Son estimaciones; puedes ajustar tu meta en Ajustes.
      </p>
    </>
  );
}
