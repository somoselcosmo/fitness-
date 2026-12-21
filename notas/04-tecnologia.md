# Tecnología (borrador)

**Decidido:** Opción A — app web instalable (PWA), publicada gratis en **GitHub Pages**, datos en el teléfono, funciona sin internet.

## Opción A — Web app instalable (PWA) ⭐ recomendada para empezar
- Se abre en el navegador y se puede "instalar" en el celular como una app.
- Un solo código para celular y computadora.
- Gratis de alojar en **GitHub Pages**.
- Datos guardados en el propio dispositivo (IndexedDB); más adelante, sincronizar con la nube.
- Stack propuesto: **React + Vite + TypeScript**, gráficas con una librería ligera, modo sin conexión con un *service worker*.

## Opción B — App nativa multiplataforma
- React Native (Expo) o Flutter.
- Acceso más fácil a cámara (código de barras), notificaciones.
- Más trabajo para instalar en el teléfono (sobre todo iPhone).

## Opción C — Con backend en la nube desde el principio (descartada por ahora)
- Como la app es personal (yo y quizás mi pareja, cada uno en su celular), **no hace falta** servidor ni cuentas.
- Supabase o Firebase para cuentas y base de datos.
- Tiene sentido solo si la usarán varias personas o quiero sincronizar dispositivos.

## Copias de seguridad
- Como los datos viven solo en el teléfono, la app debe poder **exportar e importar** un archivo de respaldo (por si cambio de celular o borro el navegador).

## Datos de alimentos
- **Open Food Facts**: gratis y abierto, bueno para productos con código de barras.
- **USDA FoodData Central**: muy completo para alimentos genéricos (en inglés).
- **Tabla local propia**: un JSON con los alimentos que más como, en español.

## Cálculos clave
- TMB (Mifflin-St Jeor):
  - Hombre: `10·peso(kg) + 6,25·altura(cm) − 5·edad + 5`
  - Mujer: `10·peso(kg) + 6,25·altura(cm) − 5·edad − 161`
- Gasto diario = TMB × factor de actividad (1,2 sedentario … 1,9 muy activo).
- Objetivo: déficit o superávit de ~10–20 % según la meta.
- Proteína orientativa: 1,6–2,2 g por kg de peso.
