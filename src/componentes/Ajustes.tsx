import { useRef, useState } from 'react';
import {
  aplicarRespaldo, crearRespaldo, guardarLogo, guardarUltimaCopia, leerLogo, leerRespaldo, leerUltimaCopia,
  type DatosRestaurados,
} from '../lib/almacen';
import { AJUSTE_OBJETIVO, calcularMeta, edad } from '../lib/calculos';
import { haceCuanto, hoyISO } from '../lib/fechas';
import { decimal, entero } from '../lib/formato';
import { aplicarLogo, LOGOS, rutaLogo } from '../lib/logos';
import { nutrientesDe } from '../lib/nutricion';
import type { Alimento, Logo, Perfil, Tema } from '../lib/tipos';
import Confirmar from './Confirmar';
import Hoja from './Hoja';
import Icono from './Icono';
import { useAviso } from './aviso';
import {
  ACTIVIDADES, AYUDA_EJERCICIO, EDAD_MINIMA, ListaOpciones, OBJETIVOS, OPCIONES_SEXO, PREGUNTA_EJERCICIO, SelectorAltura,
  SelectorFecha, SelectorPeso,
} from './selectores';

interface Props {
  perfil: Perfil;
  alCambiarPerfil: (p: Perfil | null) => void;
  propios: Alimento[];
  alBorrarAlimento: (a: Alimento) => void;
  alRestaurar: (d: DatosRestaurados) => void;
  tema: Tema;
  alCambiarTema: (t: Tema) => void;
}

type Campo = 'nombre' | 'sexo' | 'nacimiento' | 'altura' | 'peso' | 'actividad' | 'objetivo' | 'meta';

export default function Ajustes({ perfil, alCambiarPerfil, propios, alBorrarAlimento, alRestaurar, tema, alCambiarTema }: Props) {
  const avisar = useAviso();
  const [editando, setEditando] = useState<Campo | null>(null);
  const [viendoPropios, setViendoPropios] = useState(false);
  const [borrandoTodo, setBorrandoTodo] = useState(false);
  const [copiaPendiente, setCopiaPendiente] = useState<DatosRestaurados | null>(null);
  const [errorCopia, setErrorCopia] = useState('');
  const [ultimaCopia, setUltimaCopia] = useState(leerUltimaCopia);
  const [logo, setLogo] = useState(leerLogo);
  const [viendoPasosLogo, setViendoPasosLogo] = useState(false);
  const archivo = useRef<HTMLInputElement>(null);
  const meta = calcularMeta(perfil);

  const filas: { campo: Campo; etiqueta: string; valor: string }[] = [
    { campo: 'nombre', etiqueta: 'Nombre', valor: perfil.nombre },
    { campo: 'sexo', etiqueta: 'Sexo', valor: perfil.sexo === 'mujer' ? 'Mujer' : 'Hombre' },
    { campo: 'nacimiento', etiqueta: 'Edad', valor: `${edad(perfil.nacimiento)} años` },
    { campo: 'altura', etiqueta: 'Altura', valor: `${perfil.alturaCm} cm` },
    { campo: 'peso', etiqueta: 'Peso', valor: `${decimal(perfil.pesoKg)} kg` },
    { campo: 'actividad', etiqueta: 'Ejercicio', valor: ACTIVIDADES.find((a) => a.valor === perfil.actividad)!.titulo },
    { campo: 'objetivo', etiqueta: 'Objetivo', valor: OBJETIVOS.find((o) => o.valor === perfil.objetivo)!.titulo },
  ];

  const guardarCambio = (cambio: Partial<Perfil>) => {
    const nuevo = { ...perfil, ...cambio };
    const nuevaMeta = calcularMeta(nuevo).kcal;
    alCambiarPerfil(nuevo);
    setEditando(null);
    avisar({ texto: nuevaMeta !== meta.kcal ? `Guardado. Tu meta ahora es ${entero(nuevaMeta)} kcal` : 'Guardado' });
  };

  const exportar = () => {
    const blob = new Blob([JSON.stringify(crearRespaldo(), null, 2)], { type: 'application/json' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(blob);
    enlace.download = `avocado-copia-${hoyISO()}.json`;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    window.setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
    const ahora = new Date().toISOString();
    guardarUltimaCopia(ahora);
    setUltimaCopia(ahora);
    avisar({ texto: 'Copia guardada en Descargas' });
  };

  const cambiarLogo = (l: Logo) => {
    guardarLogo(l);
    aplicarLogo(l);
    setLogo(l);
  };

  const elegirArchivo = async (f?: File) => {
    if (!f) return;
    setErrorCopia('');
    try {
      setCopiaPendiente(leerRespaldo(await f.text()));
    } catch (e) {
      setErrorCopia(e instanceof Error ? e.message : 'No se pudo leer el archivo.');
    } finally {
      if (archivo.current) archivo.current.value = '';
    }
  };

  const ajuste = Math.round(AJUSTE_OBJETIVO[perfil.objetivo] * 100);

  return (
    <>
      <header className="encabezado">
        <h1>Ajustes</h1>
      </header>

      <section className="grupo" aria-labelledby="titulo-perfil">
        <h2 id="titulo-perfil">Tu perfil</h2>
        <ul className="filas">
          {filas.map((f) => (
            <li key={f.campo}>
              <button className="fila" onClick={() => setEditando(f.campo)}>
                <span className="fila-etiqueta">{f.etiqueta}</span>
                <span className="fila-valor">{f.valor}</span>
                <Icono nombre="adelante" tamano={18} />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="grupo" aria-labelledby="titulo-meta">
        <h2 id="titulo-meta">Tu meta</h2>
        <div className="tarjeta-meta">
          <p className="tarjeta-meta-cifra">
            <strong>{entero(meta.kcal)}</strong> kcal al día
          </p>
          <div className="macros-meta">
            <div className="macro-meta proteina"><strong>{meta.proteinasG} g</strong><span>Proteínas</span></div>
            <div className="macro-meta carbo"><strong>{meta.carbohidratosG} g</strong><span>Carbohidratos</span></div>
            <div className="macro-meta grasa"><strong>{meta.grasasG} g</strong><span>Grasas</span></div>
          </div>
          <p className="nota">
            {meta.manual
              ? `Pusiste esta meta a mano. La calculada para ti es ${entero(meta.calculadaKcal)} kcal.`
              : `Gastas unas ${entero(meta.gasto)} kcal al día${ajuste ? ` y le ${ajuste > 0 ? 'sumamos' : 'restamos'} un ${Math.abs(ajuste)} % por tu objetivo` : ''}${meta.minimoAplicado ? '. La subimos al mínimo recomendado' : ''}.`}
          </p>
          <button className="boton-secundario" onClick={() => setEditando('meta')}>
            Cambiar la meta
          </button>
        </div>
      </section>

      <section className="grupo" aria-labelledby="titulo-apariencia">
        <h2 id="titulo-apariencia">Apariencia</h2>
        <div className="segmentado" role="radiogroup" aria-labelledby="titulo-apariencia">
          {(
            [
              ['sistema', 'Automático'],
              ['claro', 'Claro'],
              ['oscuro', 'Oscuro'],
            ] as [Tema, string][]
          ).map(([t, texto]) => (
            <button key={t} role="radio" aria-checked={tema === t} className={tema === t ? 'activa' : ''} onClick={() => alCambiarTema(t)}>
              {texto}
            </button>
          ))}
        </div>
      </section>

      <section className="grupo" aria-labelledby="titulo-logo">
        <h2 id="titulo-logo">Logo</h2>
        <ul className="filas">
          <li>
            <div className="logos" role="radiogroup" aria-labelledby="titulo-logo">
              {LOGOS.map((l) => (
                <button key={l.id} role="radio" aria-checked={logo === l.id} className="logo-opcion" onClick={() => cambiarLogo(l.id)}>
                  <span className="logo-imagen">
                    <img src={rutaLogo(l.id)} alt="" width={64} height={64} />
                    {logo === l.id && (
                      <span className="logo-marca">
                        <Icono nombre="check" tamano={14} grosor={3} />
                      </span>
                    )}
                  </span>
                  {l.nombre}
                </button>
              ))}
            </div>
          </li>
          <li>
            <button className="fila" onClick={() => setViendoPasosLogo(true)}>
              <Icono nombre="celular" tamano={20} />
              <span className="fila-etiqueta">
                Cambiar el ícono del celular
                <small>Cambia cuando vuelves a instalar la app</small>
              </span>
              <Icono nombre="adelante" tamano={18} />
            </button>
          </li>
        </ul>
      </section>

      <section className="grupo" aria-labelledby="titulo-datos">
        <h2 id="titulo-datos">Tus datos</h2>
        <ul className="filas">
          <li>
            <button className="fila" onClick={() => setViendoPropios(true)}>
              <span className="fila-etiqueta">Alimentos creados por ti</span>
              <span className="fila-valor">{propios.length}</span>
              <Icono nombre="adelante" tamano={18} />
            </button>
          </li>
          <li>
            <button className="fila" onClick={exportar}>
              <Icono nombre="descargar" tamano={20} />
              <span className="fila-etiqueta">
                Guardar una copia
                <small>{ultimaCopia ? `Última copia: ${haceCuanto(ultimaCopia)}` : 'Aún no has guardado ninguna'}</small>
              </span>
            </button>
          </li>
          <li>
            <button className="fila" onClick={() => archivo.current?.click()}>
              <Icono nombre="subir" tamano={20} />
              <span className="fila-etiqueta">
                Restaurar una copia
                <small>Para pasar tus datos a otro celular</small>
              </span>
            </button>
          </li>
        </ul>
        <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={(e) => elegirArchivo(e.target.files?.[0])} />
        {errorCopia && <p className="error" role="alert">{errorCopia}</p>}
        <p className="nota">Tus datos solo están en este celular. Guarda una copia de vez en cuando por si lo cambias o lo pierdes.</p>
      </section>

      <section className="grupo" aria-labelledby="titulo-acerca">
        <h2 id="titulo-acerca">Sobre Avocado</h2>
        <div className="acerca">
          <img src={rutaLogo(logo)} alt="" width={48} height={48} />
          <p>
            <strong>Avocado</strong>
            <span>Versión {__VERSION__}</span>
          </p>
        </div>
        <p className="nota">
          Las calorías de los alimentos son aproximadas y la meta es una estimación: no reemplaza a un profesional de la salud.
        </p>
      </section>

      <button className="boton-texto peligro borrar-todo" onClick={() => setBorrandoTodo(true)}>
        <Icono nombre="papelera" tamano={18} />
        Borrar todo y empezar de nuevo
      </button>

      {editando && editando !== 'meta' && (
        <EditarCampo campo={editando} perfil={perfil} alGuardar={guardarCambio} alCerrar={() => setEditando(null)} />
      )}
      {editando === 'meta' && (
        <EditarMeta perfil={perfil} calculada={meta.calculadaKcal} alGuardar={guardarCambio} alCerrar={() => setEditando(null)} />
      )}

      {viendoPropios && (
        <Hoja titulo="Alimentos creados por ti" alCerrar={() => setViendoPropios(false)}>
          {propios.length === 0 ? (
            <p className="nota">Todavía no has creado alimentos. Puedes crearlos desde el buscador, copiando los datos de la etiqueta.</p>
          ) : (
            <ul className="filas">
              {propios.map((a) => {
                const p = a.porciones[0];
                return (
                  <li key={a.id} className="fila fija">
                    <span className="fila-etiqueta">
                      {a.nombre}
                      <small>
                        1 {p.nombre} ({p.gramos} g): {entero(nutrientesDe(a, p.gramos).kcal)} kcal
                      </small>
                    </span>
                    <button className="boton-icono" onClick={() => alBorrarAlimento(a)} aria-label={`Borrar ${a.nombre}`}>
                      <Icono nombre="papelera" tamano={20} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Hoja>
      )}

      {viendoPasosLogo && (
        <Hoja
          titulo="Cambiar el ícono del celular"
          subtitulo="El ícono que ya está en tu pantalla de inicio no cambia solo. Para ver el logo nuevo, vuelve a instalar la app:"
          alCerrar={() => setViendoPasosLogo(false)}
          pie={
            <button className="boton-principal" onClick={exportar}>
              <Icono nombre="descargar" tamano={20} />
              Guardar una copia
            </button>
          }
        >
          <ol className="pasos-logo">
            <li>Guarda una copia de tus datos, por si acaso.</li>
            <li>Mantén presionado el ícono de Avocado en tu pantalla de inicio y quítalo (Desinstalar o Eliminar).</li>
            <li>Abre Avocado en el navegador, con el enlace de siempre, y revisa en Ajustes que esté el logo que quieres.</li>
            <li>En el menú del navegador, toca «Instalar app» o «Agregar a la pantalla de inicio».</li>
          </ol>
          <p className="nota">Si al abrirla te pide crear tu perfil, toca «Restaurar una copia» en esa primera pantalla.</p>
        </Hoja>
      )}

      {copiaPendiente && (
        <Confirmar
          titulo="¿Restaurar esta copia?"
          texto={`Tus datos actuales se reemplazan por los de la copia${
            copiaPendiente.perfil ? ` de ${copiaPendiente.perfil.nombre}` : ''
          }: ${copiaPendiente.registros.length} alimentos anotados y ${copiaPendiente.alimentosPropios.length} creados por ti.`}
          accion="Restaurar"
          alConfirmar={() => {
            aplicarRespaldo(copiaPendiente);
            alRestaurar(copiaPendiente);
            setCopiaPendiente(null);
            avisar({ texto: 'Copia restaurada' });
          }}
          alCerrar={() => setCopiaPendiente(null)}
        />
      )}

      {borrandoTodo && (
        <Confirmar
          titulo="¿Borrar todo?"
          texto="Se borran tu perfil, tu diario y los alimentos que creaste. Si quieres conservarlos, guarda una copia antes."
          accion="Borrar todo"
          peligro
          alConfirmar={() => {
            setBorrandoTodo(false);
            alCambiarPerfil(null);
          }}
          alCerrar={() => setBorrandoTodo(false)}
        />
      )}
    </>
  );
}

const TITULOS: Record<Exclude<Campo, 'meta'>, string> = {
  nombre: 'Tu nombre',
  sexo: 'Sexo',
  nacimiento: 'Fecha de nacimiento',
  altura: 'Altura',
  peso: 'Peso',
  actividad: PREGUNTA_EJERCICIO,
  objetivo: '¿Qué quieres lograr?',
};

function EditarCampo({
  campo, perfil, alGuardar, alCerrar,
}: {
  campo: Exclude<Campo, 'meta'>;
  perfil: Perfil;
  alGuardar: (c: Partial<Perfil>) => void;
  alCerrar: () => void;
}) {
  const [b, setB] = useState(perfil);
  const valido =
    campo === 'nombre' ? b.nombre.trim().length > 0 : campo === 'nacimiento' ? edad(b.nacimiento) >= EDAD_MINIMA : true;
  const cambio = (): Partial<Perfil> => {
    switch (campo) {
      case 'nombre': return { nombre: b.nombre.trim() };
      case 'sexo': return { sexo: b.sexo };
      case 'nacimiento': return { nacimiento: b.nacimiento };
      case 'altura': return { alturaCm: b.alturaCm };
      case 'peso': return { pesoKg: b.pesoKg };
      case 'actividad': return { actividad: b.actividad };
      case 'objetivo': return { objetivo: b.objetivo };
    }
  };
  const guardar = () => valido && alGuardar(cambio());

  return (
    <Hoja
      titulo={TITULOS[campo]}
      subtitulo={campo === 'actividad' ? AYUDA_EJERCICIO : undefined}
      alCerrar={alCerrar}
      pie={
        <button className="boton-principal" disabled={!valido} onClick={guardar}>
          Guardar
        </button>
      }
    >
      {campo === 'nombre' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            guardar();
          }}
        >
          <input
            className="campo campo-grande"
            autoFocus
            value={b.nombre}
            maxLength={30}
            enterKeyHint="done"
            autoCapitalize="words"
            aria-label="Tu nombre"
            onChange={(e) => setB({ ...b, nombre: e.target.value })}
          />
        </form>
      )}
      {campo === 'sexo' && <ListaOpciones opciones={OPCIONES_SEXO} valor={b.sexo} alElegir={(sexo) => setB({ ...b, sexo })} />}
      {campo === 'nacimiento' && <SelectorFecha valor={b.nacimiento} alCambiar={(nacimiento) => setB({ ...b, nacimiento })} />}
      {campo === 'altura' && <SelectorAltura valor={b.alturaCm} alCambiar={(alturaCm) => setB({ ...b, alturaCm })} />}
      {campo === 'peso' && <SelectorPeso valor={b.pesoKg} alCambiar={(pesoKg) => setB({ ...b, pesoKg })} />}
      {campo === 'actividad' && (
        <ListaOpciones opciones={ACTIVIDADES} valor={b.actividad} alElegir={(actividad) => setB({ ...b, actividad })} />
      )}
      {campo === 'objetivo' && (
        <ListaOpciones opciones={OBJETIVOS} valor={b.objetivo} alElegir={(objetivo) => setB({ ...b, objetivo })} />
      )}
    </Hoja>
  );
}

function EditarMeta({
  perfil, calculada, alGuardar, alCerrar,
}: {
  perfil: Perfil;
  calculada: number;
  alGuardar: (c: Partial<Perfil>) => void;
  alCerrar: () => void;
}) {
  const [propia, setPropia] = useState(perfil.metaManualKcal !== undefined);
  const [texto, setTexto] = useState(String(perfil.metaManualKcal ?? calculada));
  const valor = Number(texto);
  const valido = !propia || (valor >= 1000 && valor <= 6000);

  return (
    <Hoja
      titulo="Tu meta de calorías"
      alCerrar={alCerrar}
      pie={
        <button
          className="boton-principal"
          disabled={!valido}
          onClick={() => alGuardar({ metaManualKcal: propia ? Math.round(valor) : undefined })}
        >
          Guardar
        </button>
      }
    >
      <ListaOpciones
        opciones={[
          { valor: 'calculada', titulo: `Usar la calculada: ${entero(calculada)} kcal`, detalle: 'Se ajusta sola si cambias tu peso o tu ejercicio' },
          { valor: 'propia', titulo: 'Poner mi propia meta', detalle: 'Por ejemplo, la que te dio tu nutricionista' },
        ]}
        valor={propia ? 'propia' : 'calculada'}
        alElegir={(v) => setPropia(v === 'propia')}
      />
      {propia && (
        <label className="campo-etiqueta">
          <span>Calorías al día</span>
          <span className="campo-con-unidad">
            <input
              className="campo"
              inputMode="numeric"
              enterKeyHint="done"
              value={texto}
              onChange={(e) => setTexto(e.target.value.replace(/\D/g, ''))}
            />
            <span>kcal</span>
          </span>
          {!valido && <small className="error">Escribe un número entre 1.000 y 6.000.</small>}
        </label>
      )}
      <p className="nota">Los macros se reparten solos a partir de esta meta.</p>
    </Hoja>
  );
}
