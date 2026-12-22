# Etapa 2 — Diario de comidas ✅ programada

## Qué hace
- En "Hoy", cada comida (desayuno, almuerzo, cena, snacks) tiene un botón **+**.
- **Buscador** sin importar tildes ni mayúsculas ("chocolo" encuentra "chócolo").
- Lista por categorías y **recientes** (los últimos alimentos usados) para registrar rápido.
  Desde la versión 0.4.2 se eligen con filtros debajo del buscador.
- Al elegir un alimento: **porción casera** (ej. "arepa mediana (60 g)") o **gramos**,
  cantidad con botones − / +, y vista previa de calorías y macros.
- Se pueden agregar varios alimentos seguidos; "← Listo" vuelve a Hoy.
- Tocar un alimento del diario permite **cambiar la cantidad, moverlo de comida o quitarlo**.
- **Navegar entre días** (‹ ›) y **copiar una comida del día anterior**.
- **Crear alimentos propios** con los datos de la etiqueta (por porción).
  Desde la versión 0.6.1 se les pone categoría y se pueden cambiar
  (ver [09-pulido.md](09-pulido.md)).
- El anillo y las barras se llenan con lo registrado; si te pasas, se ve en color semilla.
- El respaldo ahora incluye el diario y los alimentos propios.

## Base de alimentos
- ~100 alimentos en `src/datos/alimentos.ts`: básicos, carnes, lácteos, frutas,
  bebidas y platos típicos (bandeja paisa, calentado, pericos, sancocho, empanada…).
- ⚠️ Los valores son **aproximados** (referencias tipo USDA y valores típicos colombianos).
  Los platos típicos son estimaciones de una preparación casera promedio.
- Pendiente: revisar los valores uno por uno contra la Tabla de Composición de
  Alimentos Colombianos del ICBF, y ajustar las porciones a como se sirven en casa.

## Probado
- 16 pruebas automáticas (cálculos, búsqueda, porciones, coherencia de calorías y macros).
- En celular simulado: agregar por porción y por gramos, editar, recargar,
  cambiar de día, copiar del día anterior, crear alimento propio, modo oscuro.
