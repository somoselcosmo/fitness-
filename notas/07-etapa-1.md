# Etapa 1 — Perfil, meta y pantalla "Hoy" ✅ programada

Objetivo: abrir la app, poner mis datos y ver **cuántas calorías y macros me tocan hoy**.

## 1. Perfil (primera vez que abro la app)
Un paso por pantalla, con botones grandes:
1. Nombre (para saludar).
2. Sexo (para la fórmula).
3. Fecha de nacimiento → edad.
4. Altura (cm).
5. Peso actual (kg).
6. Nivel de actividad. Desde la versión 0.4.1 la pregunta es «¿Cuánto ejercicio
   vas a hacer?» (el que se piensa hacer, aunque todavía no se haya empezado):
   - Ninguno (×1,2) — sin ejercicio, casi todo el día sentado
   - 1 o 2 días por semana (×1,375)
   - 3 a 5 días por semana (×1,55)
   - 6 o 7 días por semana (×1,725)
   - Todos los días y trabajo físico (×1,9)
7. Objetivo: **bajar grasa** / **mantener** / **ganar músculo**.
8. Resumen: "Tu meta es 2.150 kcal al día" → Empezar.

## 2. Cálculo de la meta
- TMB (Mifflin-St Jeor) × factor de actividad = gasto diario.
- Bajar grasa: −20 % · Mantener: 0 % · Ganar músculo: +10 %.
- Mínimo de seguridad: nunca menos de 1.200 kcal (mujer) / 1.500 kcal (hombre).
- Macros:
  - Proteínas: 1,8 g por kg de peso (4 kcal/g).
  - Grasas: 25 % de las calorías (9 kcal/g).
  - Carbohidratos: lo que sobra (4 kcal/g).
- Se recalcula cuando actualizo mi peso.
- En Ajustes se puede editar la meta a mano.

### Ejemplo
Hombre, 28 años, 175 cm, 80 kg, moderado, bajar grasa:
- TMB = 10·80 + 6,25·175 − 5·28 + 5 = **1.759 kcal**
- Gasto = 1.759 × 1,55 = **2.726 kcal**
- Meta = 2.726 × 0,8 ≈ **2.181 kcal**
- Proteínas 144 g · Grasas 61 g · Carbohidratos 265 g

## 3. Pantalla "Hoy" (sin registrar comidas todavía)
- Saludo + fecha.
- **Anillo grande** de calorías: "Te quedan 2.180 kcal".
- **3 barras**: proteínas, carbohidratos, grasas (consumido / meta).
- Tarjetas de comidas vacías: Desayuno, Almuerzo, Cena, Snacks (con "+").
- Barra inferior: Hoy · **+** · Progreso · Ajustes.

## 4. Base técnica que se monta en esta etapa
- Proyecto React + Vite + TypeScript.
- Instalable y funcionando sin internet.
- Datos guardados en el celular.
- Modo claro/oscuro.
- Publicación automática en GitHub Pages.

## Cuándo está "terminada"
- [ ] Puedo instalarla en el celular desde GitHub Pages. *(falta publicarla)*
- [x] Completo el perfil y veo mi meta.
- [x] Cierro y abro la app y mis datos siguen ahí.
- [x] Funciona en modo avión.

Probado en un celular simulado (Pixel 7): bienvenida, meta, pantalla Hoy, recarga,
sin conexión y modo oscuro.
