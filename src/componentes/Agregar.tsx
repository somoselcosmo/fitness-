import { useMemo, useState } from 'react';
import { buscar, COMIDAS, crearRegistro, nutrientesDe } from '../lib/nutricion';
import type { Alimento, Comida, Registro } from '../lib/tipos';
import DetalleAlimento from './DetalleAlimento';
import CrearAlimento from './CrearAlimento';

interface Props {
  alimentos: Alimento[];
  registros: Registro[];
  fecha: string;
  comidaInicial: Comida;
  alAgregar: (r: Registro) => void;
  alCrearAlimento: (a: Alimento) => void;
  alCerrar: () => void;
}

export default function Agregar({ alimentos, registros, fecha, comidaInicial, alAgregar, alCrearAlimento, alCerrar }: Props) {
  const [comida, setComida] = useState<Comida>(comidaInicial);
  const [texto, setTexto] = useState('');
  const [elegido, setElegido] = useState<Alimento | null>(null);
  const [creando, setCreando] = useState(false);
  const [aviso, setAviso] = useState('');

  // Los últimos alimentos usados (sin repetir), para registrar más rápido.
  const recientes = useMemo(() => {
    const vistos = new Set<string>();
    const lista: Alimento[] = [];
    for (let i = registros.length - 1; i >= 0 && lista.length < 8; i--) {
      const id = registros[i].alimentoId;
      if (vistos.has(id)) continue;
      vistos.add(id);
      const a = alimentos.find((x) => x.id === id);
      if (a) lista.push(a);
    }
    return lista;
  }, [registros, alimentos]);

  const resultados = useMemo(() => buscar(alimentos, texto), [alimentos, texto]);
  const buscando = texto.trim().length > 0;

  const grupos = useMemo(() => {
    const m = new Map<string, Alimento[]>();
    for (const a of alimentos) m.set(a.categoria, [...(m.get(a.categoria) ?? []), a]);
    return [...m.entries()];
  }, [alimentos]);

  const mostrarAviso = (t: string) => {
    setAviso(t);
    window.setTimeout(() => setAviso(''), 1800);
  };

  return (
    <div className="pantalla-completa">
      <div className="agregar-cabeza">
        <div className="fila-cabeza">
          <button className="boton-texto" onClick={alCerrar}>← Listo</button>
          <strong>Agregar alimento</strong>
          <span style={{ width: 56 }} />
        </div>
        <div className="chips">
          {COMIDAS.map((c) => (
            <button key={c.id} className={`chip ${comida === c.id ? 'activa' : ''}`} onClick={() => setComida(c.id)}>
              {c.nombre}
            </button>
          ))}
        </div>
        <input
          className="campo buscador"
          type="search"
          placeholder="Buscar: arepa, frijoles, pollo…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          autoFocus
        />
      </div>

      <div className="agregar-lista">
        {buscando ? (
          <>
            {resultados.map((a) => <Fila key={a.id} a={a} onClick={() => setElegido(a)} />)}
            {resultados.length === 0 && <p className="suave centro">No encontré “{texto}”.</p>}
          </>
        ) : (
          <>
            {recientes.length > 0 && (
              <>
                <h4>Recientes</h4>
                {recientes.map((a) => <Fila key={`r-${a.id}`} a={a} onClick={() => setElegido(a)} />)}
              </>
            )}
            {grupos.map(([cat, lista]) => (
              <div key={cat}>
                <h4>{cat}</h4>
                {lista.map((a) => <Fila key={a.id} a={a} onClick={() => setElegido(a)} />)}
              </div>
            ))}
          </>
        )}
        <button className="boton-secundario crear" onClick={() => setCreando(true)}>+ Crear un alimento propio</button>
      </div>

      {aviso && <div className="aviso">{aviso}</div>}

      {elegido && (
        <DetalleAlimento
          alimento={elegido}
          comidaInicial={comida}
          alConfirmar={(porcion, cantidad, c) => {
            alAgregar(crearRegistro(elegido, fecha, c, porcion, cantidad));
            mostrarAviso(`✓ ${elegido.nombre} agregado`);
            setElegido(null);
          }}
          alCerrar={() => setElegido(null)}
        />
      )}

      {creando && (
        <CrearAlimento
          nombreInicial={texto}
          alGuardar={(a) => {
            alCrearAlimento(a);
            setCreando(false);
            setElegido(a);
          }}
          alCerrar={() => setCreando(false)}
        />
      )}
    </div>
  );
}

function Fila({ a, onClick }: { a: Alimento; onClick: () => void }) {
  const p = a.porciones[0];
  const kcal = Math.round(nutrientesDe(a, p.gramos).kcal);
  return (
    <button className="fila-alimento" onClick={onClick}>
      <span>
        {a.nombre}
        <small className="suave">1 {p.nombre} · {p.gramos} g{a.propio ? ' · propio' : ''}</small>
      </span>
      <span className="kcal">{kcal} kcal</span>
    </button>
  );
}
