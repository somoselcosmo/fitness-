import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { leerLogo } from './lib/almacen';
import { aplicarLogo } from './lib/logos';
import { vigilarPantalla } from './lib/pantalla';
import './estilos.css';

// Registra el service worker: permite instalar la app y usarla sin internet.
registerSW({ immediate: true });
vigilarPantalla();
// El logo que escogiste en Ajustes (para la pestaña y para cuando instales la app).
aplicarLogo(leerLogo());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
