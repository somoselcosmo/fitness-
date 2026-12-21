import { useEffect, useMemo, useState } from 'react';
import {
  guardarPerfil, guardarPropios, guardarRegistros, guardarTema,
  leerPerfil, leerPropios, leerRegistros, leerTema, type DatosRestaurados,
} from './lib/almacen';
import { ALIMENTOS } from './datos/alimentos';
import { hoyISO } from './lib/fechas';
import { crearRegistro } from './lib/nutricion';
import type { Alimento, Comida, Perfil, Registro, Tema } from './lib/tipos';
import Bienvenida from './componentes/Bienvenida';
import Hoy from './componentes/Hoy';
import Progreso from './componentes/Progreso';
import Ajustes from './componentes/Ajustes';
import Agregar from './componentes/Agregar';
import DetalleAlimento from './componentes/DetalleAlimento';
import BarraNavegacion, { type Pestana } from './componentes/BarraNavegacion';

export default function App() {
  const [perfil, setPerfil] = useState<Perfil | null>(leerPerfil);
  const [registros, setRegistros] = useState<Registro[]>(leerRegistros);
  const [propios, setPropios] = useState<Alimento[]>(leerPropios);
  const [tema, setTema] = useState<Tema>(leerTema);
  const [pestana, setPestana] = useState<Pestana>('hoy');
  const [fecha, setFecha] = useState(hoyISO);
  const [agregarA, setAgregarA] = useState<Comida | null>(null);
  const [editando, setEditando] = useState<Registro | null>(null);

  const alimentos = useMemo(() => [...propios, ...ALIMENTOS], [propios]);

  useEffect(() => {
    const raiz = document.documentElement;
    if (tema === 'sistema') raiz.removeAttribute('data-tema');
    else raiz.setAttribute('data-tema', tema);
    guardarTema(tema);
  }, [tema]);

  // Si la app queda abierta de un día para otro, vuelve a "hoy" al regresar.
  useEffect(() => {
    let ultimoHoy = hoyISO();
    const alVolver = () => {
      const h = hoyISO();
      if (document.visibilityState === 'visible' && h !== ultimoHoy) {
        setFecha((f) => (f === ultimoHoy ? h : f));
        ultimoHoy = h;
      }
    };
    document.addEventListener('visibilitychange', alVolver);
    return () => document.removeEventListener('visibilitychange', alVolver);
  }, []);

  const cambiarPerfil = (p: Perfil | null) => {
    guardarPerfil(p);
    setPerfil(p);
    if (!p) {
      guardarRegistros([]);
      setRegistros([]);
    }
    setPestana('hoy');
  };

  const actualizarRegistros = (cambio: (r: Registro[]) => Registro[]) => {
    setRegistros((prev) => {
      const nuevos = cambio(prev);
      guardarRegistros(nuevos);
      return nuevos;
    });
  };

  const agregarRegistros = (nuevos: Registro[]) => actualizarRegistros((r) => [...r, ...nuevos]);
  const reemplazarRegistro = (r: Registro) => actualizarRegistros((lista) => lista.map((x) => (x.id === r.id ? r : x)));
  const eliminarRegistro = (id: string) => actualizarRegistros((lista) => lista.filter((x) => x.id !== id));

  const crearAlimento = (a: Alimento) => {
    setPropios((prev) => {
      const nuevos = [a, ...prev];
      guardarPropios(nuevos);
      return nuevos;
    });
  };

  const restaurar = (d: DatosRestaurados) => {
    setPerfil(d.perfil);
    setRegistros(d.registros);
    setPropios(d.alimentosPropios);
  };

  if (!perfil) return <Bienvenida alTerminar={cambiarPerfil} />;

  const alimentoDe = (r: Registro) => alimentos.find((a) => a.id === r.alimentoId);

  return (
    <div className="app">
      <main className="contenido">
        {pestana === 'hoy' && (
          <Hoy
            perfil={perfil}
            fecha={fecha}
            alCambiarFecha={setFecha}
            registros={registros}
            alAgregar={setAgregarA}
            alEditar={setEditando}
            alCopiar={agregarRegistros}
          />
        )}
        {pestana === 'progreso' && <Progreso />}
        {pestana === 'ajustes' && (
          <Ajustes
            perfil={perfil}
            alCambiarPerfil={cambiarPerfil}
            alRestaurar={restaurar}
            tema={tema}
            alCambiarTema={setTema}
          />
        )}
      </main>
      <BarraNavegacion actual={pestana} alCambiar={setPestana} />

      {agregarA && (
        <Agregar
          alimentos={alimentos}
          registros={registros}
          fecha={fecha}
          comidaInicial={agregarA}
          alAgregar={(r) => agregarRegistros([r])}
          alCrearAlimento={crearAlimento}
          alCerrar={() => setAgregarA(null)}
        />
      )}

      {editando && alimentoDe(editando) && (
        <DetalleAlimento
          alimento={alimentoDe(editando)!}
          registro={editando}
          alConfirmar={(porcion, cantidad, comida) => {
            const a = alimentoDe(editando)!;
            reemplazarRegistro(crearRegistro(a, editando.fecha, comida, porcion, cantidad, editando.id));
            setEditando(null);
          }}
          alEliminar={() => {
            eliminarRegistro(editando.id);
            setEditando(null);
          }}
          alCerrar={() => setEditando(null)}
        />
      )}
      {editando && !alimentoDe(editando) && (
        <div className="hoja-fondo" onClick={() => setEditando(null)}>
          <div className="hoja" onClick={(e) => e.stopPropagation()}>
            <h3>{editando.nombre}</h3>
            <p className="suave">Este alimento ya no existe en la lista, solo se puede borrar.</p>
            <button className="boton-peligro" onClick={() => { eliminarRegistro(editando.id); setEditando(null); }}>Borrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
