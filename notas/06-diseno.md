# Diseño

## Idea
Todo sale del **aguacate**: el fondo es color pulpa, las acciones van en el verde
de la cáscara y la semilla café es el acento. El elemento más llamativo de la app
es el **medidor de calorías con forma de aguacate** en la pantalla Hoy; lo demás
se mantiene tranquilo y ordenado alrededor.

## Colores (modo claro)
| Uso | Nombre | Hex |
|---|---|---|
| Fondo de la app | Pulpa clara | `#F3F6E6` |
| Tarjetas y hojas | Blanco | `#FFFFFF` |
| Fondos suaves (chips, íconos, pistas) | Pulpa | `#E3EDC2` |
| Botones principales (texto blanco) | Verde aguacate | `#4F7A27` |
| Bordes del medidor y barras | Verde vivo | `#6FA03A` |
| Textos verdes y enlaces | Verde hoja | `#3F6620` |
| Títulos | Cáscara | `#23361A` |
| Texto | Casi negro verdoso | `#1D2A15` |
| Texto secundario | Gris oliva | `#5F6B52` |
| Semilla del medidor | Semilla | `#8B5A2B` |
| "Te pasaste" | Naranja | `#B8460B` |

## Colores (modo oscuro)
| Uso | Hex |
|---|---|
| Fondo | `#11170D` |
| Tarjetas | `#1A2414` |
| Fondos suaves | `#26341C` |
| Botones (texto oscuro) | `#8DBF4E` |
| Textos verdes | `#A6D06A` |
| Texto | `#EEF2E2` |
| Texto secundario | `#A4AE96` |
| Semilla | `#C8925C` |
| "Te pasaste" | `#F59E5B` |

El modo oscuro no es el claro invertido: cada color se eligió aparte y se revisó
el contraste del texto (todos pasan el mínimo de lectura WCAG AA).

## Colores de los macros
| Macro | Claro | Oscuro |
|---|---|---|
| Proteínas | `#C8436A` frambuesa | `#E2668A` |
| Carbohidratos | `#B8860B` maíz | `#BE8E14` |
| Grasas | `#6A5BD1` índigo | `#8C86E8` |

Se probaron con un verificador de paletas: se distinguen entre sí también para
personas daltónicas, y se ven sobre fondo claro y oscuro. Antes eran verde, amarillo
y café, pero el verde y el café se confundían con los colores de la app.

La gráfica de Progreso usa un solo verde (`#5E8C31` claro, `#7DB043` oscuro) y una
línea punteada para la meta.

## Color del agua
| Uso | Claro | Oscuro |
|---|---|---|
| Vasos llenos | `#1F7FB4` azul | `#5CB3E3` |
| Fondo del ícono | `#E1EFF6` | `#1C3240` |
| Ícono y «¡Meta cumplida!» | `#1B6A97` | `#8FCDEF` |

Un azul que no se confunde con el índigo de las grasas. Se revisó el contraste
sobre la tarjeta en los dos modos.

## Letra
**Nunito**, redondeada como el aguacate. Va incluida dentro de la app (no se
descarga de internet), así se ve igual sin conexión. Títulos en negrilla gruesa,
números grandes en la más gruesa.

## Principios
- Pensada para **celular y una mano**: lo importante abajo, botones grandes.
- **El teclado nunca tapa el botón** de continuar o guardar.
- Para fecha, altura y peso se usan **ruedas** (como la alarma del celular), sin teclado.
- Registrar una comida en **pocos toques**, con opción de **deshacer**.
- El gesto **atrás** de Android cierra lo que está abierto, no la app.
- Textos claros, en frases normales (sin MAYÚSCULAS en las etiquetas).
- **Modo claro y oscuro**: por defecto sigue el del celular; se puede cambiar en Ajustes.
- **Un solo logo**: por ahora el Clásico; el definitivo está por escoger. No se escoge en
  Ajustes, porque el ícono del celular solo cambia al volver a instalar la app.
- Si el celular tiene "reducir movimiento", las animaciones se apagan.

## Pantallas
1. **Bienvenida**: un paso por pregunta, barra de avance y botón fijo abajo.
2. **Hoy**: semana para elegir el día, medidor aguacate, macros, agua, las comidas y, al final, los suplementos.
3. **Agregar alimento**: buscador, filtros (Todos, Recientes, Platos típicos y los demás grupos), agregar con un toque y crear uno propio con su categoría.
4. **Detalle de alimento**: porciones caseras o gramos, cantidades rápidas y lo que aporta.
5. **Progreso**: peso con su gráfica y sus registros; debajo, lo que comes: promedio, días anotados, racha, gráfica de 7 días y macros.
   La línea del peso va sin relleno porque su eje no empieza en 0 (el relleno exageraría los cambios).
6. **Ajustes**: perfil, meta, agua, suplementos, apariencia, copias de seguridad.

Navegación: barra inferior con *Hoy, Progreso y Ajustes*. Cada comida tiene su
propio botón "+" (se probó un "+" flotante, pero tapaba las calorías al bajar).
