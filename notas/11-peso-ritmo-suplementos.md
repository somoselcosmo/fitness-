# Registro de peso, ritmo para subir y suplementos (versión 0.6.0)

Tres ideas que estaban abiertas en [03-decisiones-abiertas.md](03-decisiones-abiertas.md)
(puntos 14 y 15). Me gustaron las tres y se hicieron juntas.

## Registro de peso
- En **Progreso**, arriba de todo, hay una tarjeta **Peso**: el peso de ahora,
  cuánto ha cambiado y el botón **Anotar** (con la misma rueda del perfil).
- **Gráfica** de los últimos 3 meses. Al tocarla se ve el peso de cada día.
  Los días van a escala: una semana sin pesarse se ve como un hueco más largo.
- Debajo salen los **registros**. Al tocar uno se puede cambiar o borrar (con «Deshacer»).
- Hay un peso por día: si se anota otra vez el mismo día, se reemplaza.
- **El peso del perfil es siempre el último anotado.** Por eso, al anotarlo, se
  ajustan solas la meta de calorías, los macros y la meta de agua. Cambiar el peso
  en Ajustes también lo anota como el peso de hoy.
- Al crear el perfil, ese peso queda como el primer registro. En los perfiles que ya
  existían la gráfica empieza vacía, porque no se sabe de qué día era el peso.
- Consejo que da la app: pesarse una vez por semana, en ayunas y más o menos a la
  misma hora. De un día a otro el peso cambia por el agua y la comida.

## Ritmo para subir
| Ritmo | Calorías de más | Con un gasto de 2.600 kcal |
|---|---|---|
| **Despacio** (si no se escoge) | 10 % | unas 260 kcal, cerca de 1 kg al mes |
| **Más rápido** | 20 % | unas 520 kcal, cerca de 2 kg al mes |

- Se pregunta al crear el perfil, **solo si el objetivo es subir de peso**, y se
  cambia en **Ajustes → Tu perfil → Ritmo**.
- «Despacio» es lo que hacía la app antes, así que a nadie le cambia la meta sola.
- Los kilos al mes son una idea aproximada (unas 7.700 kcal de más por kilo). Lo que
  dice la verdad es la gráfica del peso.

## Suplementos
- En **Ajustes → Suplementos** se agregan los que uno quiera: con un toque (Creatina
  5 g, Multivitamínico, Omega 3, Vitamina D, Magnesio, Colágeno) o escribiendo el
  nombre y la cantidad.
- Salen al final de **Hoy**, después de las comidas. Un toque los marca como tomados.
  Van abajo porque se marcan una vez al día y no deben empujar las comidas.
- Cada uno muestra sus **días seguidos**, contando hasta hoy (o hasta ayer, si hoy
  todavía no se marca). Se pueden marcar días anteriores.
- No suman calorías. Los batidos de proteína sí tienen, y se anotan como comida.
- Si no hay suplementos en la lista, en Hoy no sale nada.

## Datos
- Se guardan en el celular: `avocado.pesos`, `avocado.suplementos` y `avocado.tomas`.
- La copia de seguridad los incluye (copia versión 4). Las copias de antes se siguen
  pudiendo restaurar. «Borrar todo» también los borra.

## Cómo se probó
- 48 pruebas automáticas: la meta con cada ritmo, el eje de la gráfica, el último peso,
  los días seguidos (también al cambiar de mes y de año) y las copias nuevas y viejas.
- En un celular simulado, grande y pequeño, claro y oscuro: crear el perfil con cada
  ritmo, anotar, cambiar y borrar pesos, tocar la gráfica, pesos de todos los días o de
  hace un mes, agregar y marcar suplementos, guardar una copia, borrar todo y restaurar.

## Ideas para después (sin programar)
Están en [03-decisiones-abiertas.md](03-decisiones-abiertas.md), puntos 14, 15 y 17.
