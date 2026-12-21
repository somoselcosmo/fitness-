import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { vigilarPantalla } from './lib/pantalla';
import './estilos.css';

// Registra el service worker: permite instalar la app y usarla sin internet.
registerSW({ immediate: true });
vigilarPantalla();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
