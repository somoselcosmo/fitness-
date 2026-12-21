import { useMemo, useRef, useState } from 'react';
import { GRUPOS_EN_ORDEN } from '../datos/alimentos';
import { entero } from '../lib/formato';
import { buscar, COMIDAS, crearRegistro, nombreComida, nutrientesDe, sumar } from '../lib/nutricion';
import { useCapa } from '../lib/useCapa';
import type { Alimento, Comida, Registro } from '../lib/tipos';
import DetalleAlimento from './DetalleAlimento';
import CrearAlimento from './CrearAlimento';
import Icono from './Icono';
import { useAviso, vibrar } from './aviso';

interface Props {
  alimentos: Alimento[];
  registros: Registro[];
  fecha: string;
  metaKcal: number;
  comidaInicial: Comida;
  alAgregar: (r: Registro) => void;
  alQuitar: (ids: string[]) => void;
  alCrearAlimento: (a: Alimento) => void;
  alBorrarAlimento: (a: Alimento) => void;
  alCerrar: () => void;
}

export default function Agregar(props: Props) {
  const { alimentos, registros, fecha, metaKcal, comidaInicial, alAgregar, alQuitar, alCrearAlimento, alBorrarAlimento, alCerrar } = props;
  const avisar = useAviso();
  const [comida, setComida] = useState<Comida>(comidaInicial);
  const [texto, setTexto] = useState('');
  const [elegido, setElegido] = useState<Alimento | null>(null);
  const [creando, setCreando] = useState(false);
  /** Qué se ve debajo del buscador: 'todos', 'recientes' o el nombre de un grupo. */
  const [filtro, setFiltro] = useState('todos');
  const listaRef = useRef<HTMLDivElement>(null);
  useCapa(true, alCerrar);

  // Los últimos alimentos usados (sin repetir), para registrar más rápido.
  const recientes = useMemo(() => {
    const vistos = new Set<string>();
    const lista: Alimento[] = [];
    for (let i = registros.length - 1; i >= 0 && lista.length < 15; i--) {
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

  // Grupos en el orden de GRUPOS_EN_ORDEN (los platos típicos arriba); un grupo nuevo va al final.
  const grupos = useMemo(() => {
    const m = new Map<string, Alimento[]>();
    for (const a of alimentos) m.set(a.categoria, [...(m.get(a.categoria) ?? []), a]);
    const lugar = (g: string) => (GRUPOS_EN_ORDEN.indexOf(g) + 1 || GRUPOS_EN_ORDEN.length + 1);
    return [...m.entries()].sort(([a], [b]) => lugar(a) - lugar(b));
  }, [alimentos]);

  const filtros = [
    { id: 'todos', nombre: 'Todos' },
    ...(recientes.length > 0 ? [{ id: 'recientes', nombre: 'Recientes' }] : []),
    ...grupos.map(([g]) => ({ id: g, nombre: g })),
  ];
  // Si el filtro ya no existe (por ejemplo, borraste tu último alimento propio), vuelve a «Todos».
  const filtroActual = filtros.some((f) => f.id === filtro) ? filtro : 'todos';

  const elegirFiltro = (id: string, boton: HTMLElement) => {
    setFiltro(id);
    listaRef.current?.scrollTo({ top: 0 });
    boton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  };

  const enEstaComida = registros.filter((r) => r.fecha === fecha && r.comida === comida);
  const totalComida = sumar(enEstaComida).kcal;
  const nombre = nombreComida(comida);

  const agregar = (a: Alimento, porcion: string, cantidad: number) => {
    const r = crearRegistro(a, fecha, comida, porcion, cantidad);
    alAgregar(r);
    vibrar();
    avisar({ texto: `${a.nombre}: agregado ${nombre.conArticulo}`, deshacer: () => alQuitar([r.id]) });
  };

  const fila = (a: Alimento, clave = a.id) => {
    const p = a.porciones[0];
    return (
      <li key={clave} className="fila-alimento">
        <button className="fila-alimento-info" onClick={() => setElegido(a)}>
          <span className="fila-alimento-nombre">{a.nombre}</span>
          <span className="fila-alimento-detalle">
            1 {p.nombre} ({p.gramos} g){a.propio ? ', creado por ti' : ''}
          </span>
        </button>
        <span className="fila-alimento-kcal">{entero(nutrientesDe(a, p.gramos).kcal)} kcal</span>
        <button className="boton-rapido" onClick={() => agregar(a, p.nombre, 1)} aria-label={`Agregar 1 ${p.nombre} de ${a.nombre}`}>
          <Icono nombre="mas" tamano={20} />
        </button>
      </li>
    );
  };

  return (
    <div className="pantalla-completa" role="dialog" aria-modal="true" aria-label="Agregar alimento">
      <div className="agregar-cabeza">
        <div className="fila-cabeza">
          <button className="boton-icono" onClick={alCerrar} aria-label="Volver">
            <Icono nombre="atras" />
          </button>
          <h1>Agregar {nombre.conArticulo}</h1>
        </div>
        <div className="chips" role="radiogroup" aria-label="Comida">
          {COMIDAS.map((c) => (
            <button
              key={c.id}
              role="radio"
              aria-checked={comida === c.id}
              className={`chip ${comida === c.id ? 'activa' : ''}`}
              onClick={() => setComida(c.id)}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        <div className="buscador">
          <Icono nombre="buscar" tamano={20} />
          <input
            type="search"
            placeholder="Arepa, frijoles, pollo…"
            aria-label="Buscar alimento"
            value={texto}
            enterKeyHint="search"
            autoComplete="off"
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          />
          {texto && (
            <button className="boton-icono chico" onClick={() => setTexto('')} aria-label="Borrar búsqueda">
              <Icono nombre="cerrar" tamano={18} />
            </button>
          )}
        </div>
        {!buscando && (
          <div className="filtros" role="radiogroup" aria-label="Mostrar">
            {filtros.map((f) => (
              <button
                key={f.id}
                role="radio"
                aria-checked={filtroActual === f.id}
                className={`filtro ${filtroActual === f.id ? 'activa' : ''}`}
                onClick={(e) => elegirFiltro(f.id, e.currentTarget)}
              >
                {f.nombre}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="agregar-lista" ref={listaRef}>
        {buscando ? (
          resultados.length > 0 ? (
            <ul>{resultados.map((a) => fila(a))}</ul>
          ) : (
            <div className="sin-resultados">
              <p>
                No encontramos «{texto.trim()}». Puedes crearlo con los datos de la etiqueta.
              </p>
            </div>
          )
        ) : filtroActual === 'todos' ? (
          grupos.map(([categoria, lista]) => (
            <section key={categoria}>
              <h2>{categoria}</h2>
              <ul>{lista.map((a) => fila(a))}</ul>
            </section>
          ))
        ) : filtroActual === 'recientes' ? (
          <ul>{recientes.map((a) => fila(a, `reciente-${a.id}`))}</ul>
        ) : (
          <ul>{(grupos.find(([g]) => g === filtroActual)?.[1] ?? []).map((a) => fila(a))}</ul>
        )}
        <button className="boton-secundario crear" onClick={() => setCreando(true)}>
          <Icono nombre="mas" tamano={20} />
          {buscando ? `Crear «${texto.trim()}»` : 'Crear un alimento'}
        </button>
      </div>

      <footer className="agregar-pie">
        <div>
          <strong>{nombre.nombre}</strong>
          <span>
            {enEstaComida.length === 0
              ? 'Nada todavía'
              : `${enEstaComida.length} ${enEstaComida.length === 1 ? 'alimento' : 'alimentos'}, ${entero(totalComida)} kcal`}
          </span>
        </div>
        <button className="boton-principal compacto" onClick={alCerrar}>
          Listo
        </button>
      </footer>

      {elegido && (
        <DetalleAlimento
          alimento={elegido}
          comida={comida}
          metaKcal={metaKcal}
          alConfirmar={(porcion, cantidad) => {
            agregar(elegido, porcion, cantidad);
            setElegido(null);
          }}
          alBorrarAlimento={
            elegido.propio
              ? () => {
                  alBorrarAlimento(elegido);
                  setElegido(null);
                }
              : undefined
          }
          alCerrar={() => setElegido(null)}
        />
      )}

      {creando && (
        <CrearAlimento
          nombreInicial={texto.trim()}
          alGuardar={(a) => {
            alCrearAlimento(a);
            setCreando(false);
            setTexto('');
            setElegido(a);
          }}
          alCerrar={() => setCreando(false)}
        />
      )}
    </div>
  );
}
