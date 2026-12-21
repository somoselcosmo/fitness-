# Diseño (borrador)

## Idea
Inspirado en el **aguacate**: verdes naturales, un toque cálido de la semilla,
y fondo claro tipo crema. Limpio, amable, nada recargado.

## Paleta propuesta
| Uso | Color | Hex |
|---|---|---|
| Principal (botones, barras) | Verde aguacate | `#5E8C31` |
| Principal oscuro (títulos, iconos) | Cáscara | `#2F4A1E` |
| Suave (fondos de tarjetas) | Pulpa | `#E4EFC7` |
| Fondo | Crema | `#FAF8F0` |
| Acento (alertas, "te pasaste") | Semilla | `#8B5A2B` |

### Modo oscuro
| Uso | Color | Hex |
|---|---|---|
| Fondo | Cáscara noche | `#141A10` |
| Tarjetas | Cáscara | `#1F2A17` |
| Principal | Verde aguacate claro | `#8DBF4E` |
| Texto | Crema | `#F1EEDF` |
| Acento | Semilla clara | `#C08A55` |

Colores de los macros (para barras y gráficas):
- Proteínas: verde oscuro
- Carbohidratos: amarillo pulpa
- Grasas: café semilla

*(Se ajustan cuando veamos las primeras pantallas.)*

## Principios
- Pensada para **celular y una mano**: lo importante abajo, botones grandes.
- Registrar una comida en **pocos toques**.
- Números grandes y claros: "Te quedan 650 kcal".
- **Modo claro y oscuro**: por defecto sigue el del celular; se puede cambiar en Ajustes.

## Pantallas del MVP
1. **Bienvenida / perfil**: datos y objetivo → calcula la meta.
2. **Hoy**: anillo de calorías + barras de macros + comidas del día.
3. **Agregar alimento**: buscador con alimentos colombianos y porciones caseras.
4. **Progreso**: peso y gráfica.
5. **Ajustes**: perfil, respaldo (exportar/importar).

Navegación: barra inferior con *Hoy · Progreso · Ajustes*. Cada comida tiene su propio botón "+" (se probó un "+" flotante, pero tapaba las calorías al bajar).
