# Registro de agua (versión 0.5.0)

Pedido: poder anotar el agua que se toma. Estaba en la lista de extras
([02-funcionalidades.md](02-funcionalidades.md)).

## Qué hace
- En **Hoy**, debajo del resumen y antes de las comidas, hay una tarjeta **Agua**.
- Cada toque en **+** anota **un vaso de 250 ml**; **−** quita uno (por si se tocó de más).
- Una barra con un trozo por vaso de la meta se va llenando de azul. Debajo de
  «Agua» dice cuántos vasos van y cuántos litros: «2 de 11 vasos (0,5 de 2,75 L)».
- Al llegar a la meta sale **«¡Meta cumplida!»** y el ícono cambia a un chulo.
  Se puede seguir anotando más.
- El agua es de **cada día**: al elegir otro día en la semana se ve y se cambia la de ese día.
- No suma calorías ni macros.

## La meta
- **Según tu peso**: unos **35 ml por kilo** al día, redondeado a vasos enteros.
  Con 78,5 kg salen 11 vasos (2,75 L). Queda entre 6 y 16 vasos (1,5 a 4 L).
- Es un cálculo aproximado y muy usado. Si entrenas o hace mucho calor, conviene
  tomar un poco más.
- En **Ajustes → Agua → Meta de agua** se puede poner una meta propia (de 4 a 20
  vasos, con una rueda) o volver a la calculada.

## Datos
- Se guarda en el celular, en `avocado.agua`, como mililitros por día.
- La copia de seguridad ahora incluye el agua (copia versión 3). Las copias de
  antes se siguen pudiendo restaurar (llegan sin agua).
- «Borrar todo» también borra el agua.

## También en esta versión
- Después de «Borrar todo», al crear el perfil otra vez o al restaurar una copia,
  la app abre en **Hoy** (antes se quedaba en Ajustes).

## Cómo se probó
- 37 pruebas automáticas, entre ellas la meta de agua, los textos en vasos y litros,
  y leer copias con y sin agua.
- En un celular simulado (grande y pequeño, claro y oscuro): sumar y quitar vasos,
  recargar, otro día, llegar a la meta y pasarla, meta propia en Ajustes, guardar
  una copia, borrar todo y restaurarla desde la primera pantalla.

## Ideas para después (sin programar)
Están en [03-decisiones-abiertas.md](03-decisiones-abiertas.md), punto 16.
