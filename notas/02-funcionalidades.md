# Funcionalidades

Leyenda: ✅ MVP (primera versión) · 🔜 después · ❓ por decidir

## Orden propuesto de construcción
Como todo es importante, lo hacemos por etapas para que la app sirva desde el principio:

1. **Perfil + meta diaria**: calorías y los 3 macronutrientes (proteínas, carbohidratos, grasas).
2. **Diario de comidas** con alimentos colombianos → ya se puede usar todos los días.
3. **Progreso**: peso y gráfica.
4. **Plan de comidas** automático y lista de mercado.
5. Extras (agua, recordatorios, IA…).

## 1. Perfil y objetivo
- ✅ Datos básicos: edad, sexo, altura, peso, nivel de actividad.
- ✅ Objetivo: bajar grasa / mantener / ganar músculo.
- ✅ Cálculo automático de calorías diarias (fórmula Mifflin-St Jeor + factor de actividad).
- ✅ Reparto de macros (proteína, carbohidratos, grasas).
- 🔜 Ritmo del objetivo (ej. -0,5 kg/semana) y fecha estimada.

## 2. Registro de comidas (diario)
- ✅ Comidas del día: desayuno, almuerzo, cena, snacks.
- ✅ Buscar un alimento y añadir la cantidad (gramos / porciones).
- ✅ Barra de progreso: calorías y macros consumidos vs. meta.
- ✅ Copiar comida de un día anterior.
- 🔜 Alimentos y recetas favoritas.
- 🔜 Escanear código de barras.
- 🔜 Registrar por foto con IA (descartado por ahora; quizás más adelante).

## 3. Base de datos de alimentos
- ✅ Alimentos comunes con calorías y macros por 100 g.
- ✅ Poder crear mis propios alimentos.
- ✅ Fuente principal: alimentos colombianos (Tabla de Composición de Alimentos Colombianos del ICBF) + platos típicos paisas.
- 🔜 Open Food Facts para productos empacados (código de barras).
- 🔜 Recetas propias (suma de ingredientes).

## 4. Plan de comidas
- 🔜 Generar un menú del día que cuadre con mis calorías y macros.
- 🔜 Cambiar un plato por otro equivalente.
- 🔜 Lista de compras a partir del plan.

## 5. Progreso
- ✅ Registrar peso.
- ✅ Gráfica de peso en el tiempo.
- 🔜 Medidas corporales (cintura, cadera, etc.).
- 🔜 Racha de días registrados.
- 🔜 Resumen semanal.

## 6. Extras
- ✅ Registro de agua (versión 0.5.0, ver [10-agua.md](10-agua.md)).
- 🔜 Recordatorios.
- ❓ Ejercicio / pasos.
- 🔜 Asistente con IA (descartado por ahora; quizás más adelante).
