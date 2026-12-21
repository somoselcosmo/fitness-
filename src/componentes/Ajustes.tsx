import { useRef, useState } from 'react';
import { crearRespaldo, restaurarRespaldo, type DatosRestaurados } from '../lib/almacen';
import { calcularMeta } from '../lib/calculos';
import { hoyISO } from '../lib/fechas';
import type { Perfil, Tema } from '../lib/tipos';
import { ACTIVIDADES, OBJETIVOS, formatoNumero } from './textos';

interface Props {
  perfil: Perfil;
  alCambiarPerfil: (p: Perfil | null) => void;
  alRestaurar: (d: DatosRestaurados) => void;
  tema: Tema;
  alCambiarTema: (t: Tema) => void;
}

export default function Ajustes({ perfil, alCambiarPerfil, alRestaurar, tema, alCambiarTema }: Props) {
  const [mensaje, setMensaje] = useState('');
  // Cambia al importar un respaldo para que los campos muestren los datos nuevos.
  const [version, setVersion] = useState(0);
  const archivo = useRef<HTMLInputElement>(null);
  const meta = calcularMeta(perfil);
  const calculada = calcularMeta({ ...perfil, metaManualKcal: undefined }).kcal;
  const cambiar = (c: Partial<Perfil>) => alCambiarPerfil({ ...perfil, ...c });

  const exportar = () => {
    const blob = new Blob([JSON.stringify(crearRespaldo(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `avocado-respaldo-${hoyISO()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMensaje('Respaldo descargado.');
  };

  const importar = async (f?: File) => {
    if (!f) return;
    try {
      alRestaurar(restaurarRespaldo(await f.text()));
      setVersion((v) => v + 1);
      setMensaje('Respaldo restaurado.');
    } catch (e) {
      setMensaje(e instanceof Error ? e.message : 'No se pudo leer el archivo.');
    }
  };

  return (
    <>
      <header className="encabezado"><h1>Ajustes</h1></header>

      <div key={version}>
      <section className="tarjeta">
        <h3>Mi perfil</h3>
        <label className="fila">
          <span>Peso (kg)</span>
          <input
            className="campo pequeno"
            inputMode="decimal"
            defaultValue={perfil.pesoKg}
            onBlur={(e) => {
              const v = Number(e.target.value.replace(',', '.'));
              if (v >= 30 && v <= 300) cambiar({ pesoKg: v });
              else e.target.value = String(perfil.pesoKg);
            }}
          />
        </label>
        <label className="fila">
          <span>Altura (cm)</span>
          <input
            className="campo pequeno"
            inputMode="numeric"
            defaultValue={perfil.alturaCm}
            onBlur={(e) => {
              const v = Number(e.target.value);
              if (v >= 100 && v <= 250) cambiar({ alturaCm: v });
              else e.target.value = String(perfil.alturaCm);
            }}
          />
        </label>
        <label className="fila">
          <span>Actividad</span>
          <select className="campo pequeno" value={perfil.actividad} onChange={(e) => cambiar({ actividad: e.target.value as Perfil['actividad'] })}>
            {ACTIVIDADES.map((a) => <option key={a.valor} value={a.valor}>{a.titulo}</option>)}
          </select>
        </label>
        <label className="fila">
          <span>Objetivo</span>
          <select className="campo pequeno" value={perfil.objetivo} onChange={(e) => cambiar({ objetivo: e.target.value as Perfil['objetivo'] })}>
            {OBJETIVOS.map((o) => <option key={o.valor} value={o.valor}>{o.titulo}</option>)}
          </select>
        </label>
      </section>

      <section className="tarjeta">
        <h3>Mi meta</h3>
        <p className="suave">
          Calculada: {formatoNumero(calculada)} kcal · Proteínas {meta.proteinasG} g · Carbohidratos {meta.carbohidratosG} g · Grasas {meta.grasasG} g
        </p>
        <label className="fila">
          <span>Meta a mano (kcal)</span>
          <input
            className="campo pequeno"
            inputMode="numeric"
            placeholder="Automática"
            defaultValue={perfil.metaManualKcal ?? ''}
            onBlur={(e) => {
              const v = Number(e.target.value);
              cambiar({ metaManualKcal: e.target.value && v >= 800 && v <= 6000 ? v : undefined });
              if (!(v >= 800 && v <= 6000)) e.target.value = '';
            }}
          />
        </label>
      </section>
      </div>

      <section className="tarjeta">
        <h3>Apariencia</h3>
        <div className="segmentado">
          {([['sistema', 'Como el celular'], ['claro', 'Claro'], ['oscuro', 'Oscuro']] as [Tema, string][]).map(([t, texto]) => (
            <button key={t} className={tema === t ? 'activa' : ''} onClick={() => alCambiarTema(t)}>{texto}</button>
          ))}
        </div>
      </section>

      <section className="tarjeta">
        <h3>Copia de seguridad</h3>
        <p className="suave">Tus datos solo están en este celular. Guarda un respaldo de vez en cuando.</p>
        <div className="botones">
          <button className="boton-secundario" onClick={exportar}>Exportar</button>
          <button className="boton-secundario" onClick={() => archivo.current?.click()}>Importar</button>
          <input ref={archivo} type="file" accept="application/json" hidden onChange={(e) => importar(e.target.files?.[0])} />
        </div>
        {mensaje && <p className="nota">{mensaje}</p>}
      </section>

      <section className="tarjeta">
        <button
          className="boton-peligro"
          onClick={() => confirm('¿Borrar tu perfil y todo tu diario de comidas? Haz un respaldo antes si lo quieres conservar.') && alCambiarPerfil(null)}
        >
          Borrar todo y empezar de nuevo
        </button>
      </section>
    </>
  );
}
