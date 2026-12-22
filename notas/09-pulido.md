# Pulido antes de publicar la etapa 2 (versiones 0.3.0 a 0.4.2)

Pedido: "pulir bastantes cosas" antes de subir. El teclado tapaba el botón de
continuar, la fecha de nacimiento era incómoda y algunas pantallas se veían muy
básicas.

## Formularios y teclado
- Al abrir el teclado, la pantalla se encoge y el botón **Siguiente** o **Guardar**
  queda justo encima del teclado. Ya no hay que esconderlo.
- La tecla "Siguiente" del teclado pasa al próximo campo (por ejemplo, al crear
  un alimento) y en el último campo guarda.
- **Fecha de nacimiento** con tres ruedas (día, mes, año) que muestran la edad
  al instante: "Tienes 28 años".
- **Altura** y **peso** también con ruedas (el peso con décimas: 78,5 kg).
- Sexo, actividad y objetivo se eligen con un toque y pasan solos al siguiente paso.
- Al final se explica cómo se calculó la meta, paso por paso.

## Dentro de la app
- Diseño nuevo: colores pulpa y cáscara, letra Nunito, íconos propios.
- **Medidor aguacate**: la cáscara se llena a medida que comes y la semilla dice
  cuántas calorías quedan (o cuántas te pasaste, en naranja).
- Semana de lunes a domingo arriba de Hoy, con un punto en los días con registros.
- Cada comida muestra su parte de la meta ("400 de 533 kcal") y sus macros.
- **Copiar del día anterior** en cada comida.
- **Deshacer** después de agregar, quitar o copiar.
- Agregar alimento: filtros debajo del buscador (desde la versión 0.4.2), agregar
  con un toque y crear un alimento si no aparece en la búsqueda.
- Detalle del alimento: porciones caseras o gramos, cantidades rápidas (½, 1, 1½, 2),
  cuánto aporta y qué parte de la meta del día es.
- **Progreso**: promedio, días anotados, racha, gráfica de 7 días con la meta y
  tabla con los datos.
- **Ajustes**: cada dato del perfil se cambia en su propia hoja; meta propia
  (por ejemplo, la de un nutricionista); copias de seguridad con la fecha de la última.
- El gesto **atrás** del celular cierra la ventana abierta o vuelve a Hoy, en vez
  de cerrar la app.

## Logo (versión 0.4.0, quitado en la 0.4.2)
- En **Ajustes → Logo** se escogía entre Clásico (el de fábrica), Línea y Con hoja.
- Dentro de la app cambiaba al instante, pero el ícono de la pantalla de inicio
  solo cambiaba al volver a instalar la app. Era demasiado complicado, así que en
  la versión 0.4.2 **se quitó la opción**: queda el Clásico hasta escoger el logo
  definitivo (ver [03-decisiones-abiertas.md](03-decisiones-abiertas.md)).
- Los íconos del Clásico para Android (también la versión que el celular recorta
  en círculo o gota), iPhone y la pestaña del navegador están en `public/logos/`.
  Los dibujos de Línea y Con hoja quedaron en `notas/logos/`.

## Pregunta de ejercicio (versión 0.4.1)
- Al crear el perfil se preguntaba «¿Cuánto te mueves?» y se entendía como lo que
  se hace hoy. Quien todavía no entrena escogía «Casi nada» y la meta salía baja.
- Ahora la pregunta es **«¿Cuánto ejercicio vas a hacer?»**, contando el que se
  piensa hacer: Ninguno, 1 o 2 días, 3 a 5 días, 6 o 7 días por semana, o todos
  los días y trabajo físico. En Ajustes se llama «Ejercicio» y la meta se
  recalcula al cambiarlo.

## Restaurar una copia desde el inicio (versión 0.4.1)
- Al reinstalar la app o estrenar celular, si no hay datos, la primera pantalla
  tiene «Restaurar una copia» debajo de «Crear mi perfil». Antes había que crear
  un perfil de mentiras para llegar a Ajustes y restaurar.

## Alimentos para entrenar (versión 0.4.1)
- Suplementos: proteína en polvo (whey, por scoop), batido de proteína con leche
  entera y creatina (0 kcal, para anotar los días que se toma).
- Maní y frutos secos: maní tostado, mantequilla de maní y almendras. Dan muchas
  calorías en poco espacio, útiles para subir de peso.

## Filtros en Agregar alimento (versión 0.4.2)
Pedido: para llegar a la bandeja paisa había que bajar mucho o escribir, y no
siempre se quieren ver los alimentos usados hace poco.
- Debajo del buscador hay una fila de filtros que se desliza de lado: **Todos**,
  **Recientes**, **Creados por ti** (si has creado alguno) y uno por grupo
  (Platos típicos; Carnes, huevos y pescado; Cereales y panes…).
- Tocar un filtro muestra solo esos alimentos, desde arriba.
- «Todos» ya no pone los recientes arriba: para eso está «Recientes» (hasta 15
  alimentos, el último usado primero). Cada vez que abres Agregar empieza en «Todos».
- Orden nuevo de los grupos: primero lo que más se busca (platos típicos, carnes,
  cereales, granos…) y los suplementos al final.
- Los filtros se ven como pestañas con una raya debajo, para no confundirlos con
  los botones de Desayuno, Almuerzo, Cena y Snacks.
- Al escribir en el buscador se esconden y se busca en todos los alimentos; al
  borrar la búsqueda vuelve el filtro que estaba.

## Categoría de los alimentos propios (versión 0.6.1)
Pedido: al agregar un producto propio, la app no dejaba escogerle una categoría.
- «Crear alimento» tiene el campo **Categoría** (opcional), con las mismas
  categorías de los filtros y dos más, para productos comprados que no cabían en
  ninguna: **Comida rápida** y **Mecato y paquetes**. Su filtro sale cuando hay
  al menos un alimento con esa categoría.
- El alimento sale de primero en el filtro de su categoría. También está en
  «Creados por ti», que ahora los muestra separados por categoría.
- Si se está viendo un filtro (por ejemplo, Bebidas) y se crea un alimento, ya
  viene con esa categoría. Si se estaba buscando, la app no la adivina.
- Los alimentos creados antes quedan «Sin categoría» y ahora **se pueden cambiar**:
  en Ajustes → Alimentos creados por ti, o tocando el alimento → «Cambiar datos o
  categoría». Sirve también para corregir el nombre, la porción, las calorías o los
  macros. Lo que ya está anotado en el diario no cambia.
- La copia de seguridad guarda la categoría. Las copias de antes siguen sirviendo.
- Se probó con 53 pruebas automáticas y en un celular simulado, grande y pequeño,
  claro y oscuro, con el teclado abierto y con el gesto «atrás».

## Cómo se probó
- Pruebas automáticas de los cálculos, los alimentos nuevos y el orden de los
  grupos (29 pruebas).
- Recorrido completo en un celular simulado (tamaño Pixel 7), en modo claro y
  oscuro, incluyendo el teclado abierto.
