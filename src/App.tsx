import { useEffect, useState } from 'react';
import { guardarPerfil, guardarTema, leerPerfil, leerTema } from './lib/almacen';
import type { Perfil, Tema } from './lib/tipos';
import Bienvenida from './componentes/Bienvenida';
import Hoy from './componentes/Hoy';
import Progreso from './componentes/Progreso';
import Ajustes from './componentes/Ajustes';
import BarraNavegacion, { type Pestana } from './componentes/BarraNavegacion';

export default function App() {
  const [perfil, setPerfil] = useState<Perfil | null>(leerPerfil);
  const [tema, setTema] = useState<Tema>(leerTema);
  const [pestana, setPestana] = useState<Pestana>('hoy');

  useEffect(() => {
    const raiz = document.documentElement;
    if (tema === 'sistema') raiz.removeAttribute('data-tema');
    else raiz.setAttribute('data-tema', tema);
    guardarTema(tema);
  }, [tema]);

  const cambiarPerfil = (p: Perfil | null) => {
    guardarPerfil(p);
    setPerfil(p);
    setPestana('hoy');
  };

  if (!perfil) return <Bienvenida alTerminar={cambiarPerfil} />;

  return (
    <div className="app">
      <main className="contenido">
        {pestana === 'hoy' && <Hoy perfil={perfil} />}
        {pestana === 'progreso' && <Progreso />}
        {pestana === 'ajustes' && (
          <Ajustes perfil={perfil} alCambiarPerfil={cambiarPerfil} tema={tema} alCambiarTema={setTema} />
        )}
      </main>
      <BarraNavegacion actual={pestana} alCambiar={setPestana} />
    </div>
  );
}
