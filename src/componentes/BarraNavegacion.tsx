export type Pestana = 'hoy' | 'progreso' | 'ajustes';

const PESTANAS: { id: Pestana; texto: string; icono: string }[] = [
  { id: 'hoy', texto: 'Hoy', icono: '🥑' },
  { id: 'progreso', texto: 'Progreso', icono: '📈' },
  { id: 'ajustes', texto: 'Ajustes', icono: '⚙️' },
];

export default function BarraNavegacion({ actual, alCambiar }: { actual: Pestana; alCambiar: (p: Pestana) => void }) {
  return (
    <nav className="navegacion">
      {PESTANAS.map((p) => (
        <button
          key={p.id}
          className={`pestana ${actual === p.id ? 'activa' : ''}`}
          onClick={() => alCambiar(p.id)}
          aria-current={actual === p.id ? 'page' : undefined}
        >
          <span aria-hidden="true">{p.icono}</span>
          {p.texto}
        </button>
      ))}
    </nav>
  );
}
