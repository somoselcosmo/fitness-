# Decisiones abiertas

Cosas que tenemos que responder antes de programar. Cuando se responda una,
se anota la respuesta en [bitacora.md](bitacora.md) y se tacha aquí.

## Producto
1. ~~**Nombre** de la app~~ → **Avocado** 🥑 (confirmado).
2. ~~¿Solo para mí o para varias personas?~~ → **Uso personal**, quizás también mi pareja. **No se va a comercializar.** Sin cuentas ni servidor: cada quien la instala en su celular y sus datos quedan en su teléfono.
3. ~~¿Dónde la voy a usar?~~ → **Solo en el celular.** El diseño será pensado para pantalla de teléfono (mobile-first).
4. ~~¿Necesita funcionar sin internet?~~ → **Sí, debe funcionar sin internet** (confirmado por escrito). Encaja con guardar los datos en el teléfono.
5. ~~¿En qué país vivo / qué comidas como?~~ → **Medellín, Colombia**. Base de alimentos colombiana (ver [05-alimentos-colombia.md](05-alimentos-colombia.md)).
6. ~~¿Qué es lo más importante?~~ → **Todo**: calorías, macros y progreso. Falta decidir el **orden** en que se construye (propuesta en [02-funcionalidades.md](02-funcionalidades.md)).
7. ~~¿Algo con IA?~~ → **No por ahora.** El registro será manual. Se podría considerar más adelante.

## Diseño
8. Estilo visual → **tonos verdes del aguacate** (propuesta en [06-diseno.md](06-diseno.md)). **Modo claro y oscuro** (sigue al del celular, con opción de cambiarlo en Ajustes).
9. ¿Idioma? (asumo español)
13. **Logo definitivo** (abierta otra vez). En la versión 0.4.0 se podía escoger
    en Ajustes entre Clásico, Línea y Con hoja, pero el ícono del celular solo
    cambiaba al quitar la app y volver a instalarla: demasiado complicado solo
    para cambiar un ícono. ~~Escoger el logo en Ajustes~~ → **se quitó** en la
    versión 0.4.2. Por ahora queda el **Clásico**.
    - Falta decidir: **un solo logo**, el definitivo. Puede ser uno de los que ya
      hay o una imagen que yo mismo traiga.
      - Clásico (el de ahora): <img src="../public/logos/clasico.svg" width="56" alt="Clásico">
      - Línea: <img src="logos/linea.svg" width="56" alt="Línea">
      - Con hoja: <img src="logos/hoja.svg" width="56" alt="Con hoja">
    - Si es una imagen propia: mejor cuadrada, de 512 × 512 píxeles o más, con el
      dibujo centrado y con margen alrededor (Android recorta el ícono en círculo
      o en gota).
    - Al cambiarlo, puede que el ícono de la pantalla de inicio no cambie solo y
      haya que volver a instalar la app **una sola vez** (guardar una copia, quitar
      la app, instalarla y tocar «Restaurar una copia» en la primera pantalla).

14. **Batidos de proteína y creatina**.
    - ~~Proteína en la base~~ → hecho en la versión 0.4.1: «Proteína en polvo
      (whey)» por scoop de 30 g (120 kcal, 23 g de proteína) y «Batido de proteína
      con leche entera» (un vaso con 1 scoop: 272 kcal, 31 g de proteína). Si la
      marca propia es muy distinta, se crea como alimento propio con su etiqueta.
    - ~~Creatina en la base~~ → hecho en la 0.4.1: se puede anotar (5 g, 0 kcal)
      para llevar la cuenta de los días que se toma.
    - ~~Lista de «Suplementos» en Hoy~~ → hecho en la versión 0.6.0: se marca con un
      toque y muestra los días seguidos. Sirve para la creatina y para cualquier otro
      (ver [11-peso-ritmo-suplementos.md](11-peso-ritmo-suplementos.md)).
    - Sigue abierto: un **recordatorio a una hora**. Necesita notificaciones, que en
      una app web instalada son limitadas (sobre todo con la app cerrada).

15. **Subir de peso haciendo ejercicio**. La meta de unas 2.000 kcal salía baja
    porque al crear el perfil se respondió lo que se hacía en ese momento (sin
    entrenar), y «Casi nada» no cuenta ejercicio.
    - ~~Poder escoger el ejercicio que se **va a hacer**~~ → hecho en la versión
      0.4.1: la pregunta ahora es «¿Cuánto ejercicio vas a hacer?» (Ninguno,
      1 o 2 días, 3 a 5 días, 6 o 7 días por semana, o todos los días y trabajo
      físico). En Ajustes se llama «Ejercicio».
    - ~~Escoger el **ritmo para subir**~~ → hecho en la versión 0.6.0: Despacio (10 %
      más, unas 250 kcal) o Más rápido (20 % más, unas 500 kcal). Si no se escoge,
      queda Despacio (ver [11-peso-ritmo-suplementos.md](11-peso-ritmo-suplementos.md)).
    Propuestas que siguen abiertas (sin programar):
    - Con el registro de peso (ya hecho): si en 2 o 3 semanas el peso no sube,
      sugerir subir la meta unas 200 kcal.
    - Ritmo también para **bajar** de peso (hoy se resta un 20 % fijo).
    - Anotar el ejercicio de cada día y sumar esas calorías: más preciso en teoría,
      pero las calorías quemadas que calculan relojes y apps suelen salir
      exageradas, y habría que bajar el nivel de actividad para no contar el
      ejercicio dos veces. Por ahora se propone no hacerlo.
    - Falta decidir: ¿anotar el ejercicio o no?

16. **Registro de agua**.
    - ~~Anotar el agua~~ → hecho en la versión 0.5.0: tarjeta «Agua» en Hoy con
      vasos de 250 ml (+ y −) y una meta de unos 35 ml por kilo de peso, que se
      puede cambiar en Ajustes (ver [10-agua.md](10-agua.md)).
    Ideas que siguen abiertas (sin programar):
    - Escoger el **tamaño del vaso** o anotar una **botella** (por ejemplo, de 600 ml).
    - Ver el agua en **Progreso**: promedio de la semana y días con la meta cumplida.
    - **Recordatorio** para tomar agua. Necesita notificaciones, que en una app
      web instalada son limitadas (sobre todo con la app cerrada).
    - ¿Contar el café, los jugos o la aguapanela como agua? Por ahora no.

17. **Registro de peso**.
    - ~~Anotar el peso y ver la gráfica~~ → hecho en la versión 0.6.0, en Progreso
      (ver [11-peso-ritmo-suplementos.md](11-peso-ritmo-suplementos.md)).
    Ideas que siguen abiertas (sin programar):
    - **Peso al que quiero llegar**, con su línea en la gráfica.
    - Anotar el peso de **otro día** que se olvidó (hoy solo se anota el de hoy).
    - Ver **más de 3 meses** en la gráfica.
    - Aviso en Hoy si pasan más de 7 días sin pesarse.

18. **Categorías de los alimentos que creo**.
    - ~~Escoger la categoría al crear un alimento~~ → hecho en la versión 0.6.1, y
      también se pueden cambiar los que ya existían (ver [09-pulido.md](09-pulido.md)).
    Ideas que siguen abiertas (sin programar):
    - Crear **categorías propias**, con el nombre que uno quiera.
    - Traer en la base alimentos de **comida rápida y mecato** (hamburguesa, pizza,
      perro caliente, papas de paquete), con valores aproximados.

## Técnica (ver [04-tecnologia.md](04-tecnologia.md))
10. ~~¿PWA o nativa?~~ → **App web instalable (PWA)**, publicada en **GitHub Pages**.
11. ~~¿Dónde se guardan los datos?~~ → **En el teléfono**, con exportar/importar respaldo.
12. ~~¿Experiencia programando?~~ → **Mínima.** Claude escribe el código y lo explica; yo pruebo y aprendo.
