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
13. ~~**Logo**~~ → **Se escoge en Ajustes** entre tres: Clásico (el de fábrica),
    Línea y Con hoja (versión 0.4.0).
    - Dentro de la app cambia al instante (se ve en Ajustes, en «Sobre Avocado» y
      en la pestaña del navegador).
    - **Ícono del celular** (pantalla de inicio): lo fija el teléfono al instalar
      la app y la app no lo puede cambiar por su cuenta. La app recuerda el logo
      elegido y lo usa **la próxima vez que se instale**; en Ajustes explica los
      pasos (guardar una copia, quitar la app y volver a instalarla).

14. **Batidos de proteína y creatina** (idea nueva, sin programar). Propuesta:
    - **Batido de proteína**: hoy ya se puede anotar con «Crear alimento», copiando
      la etiqueta del tarro (por scoop). Mejora: traer en la base una proteína en
      polvo genérica (1 scoop de 30 g ≈ 120 kcal, 24 g de proteína) y la porción
      «scoop», para anotarla en un toque y que sume a calorías y proteínas.
    - **Creatina**: casi no tiene calorías, así que no cambia la meta. Lo útil es
      **recordar tomarla cada día**: una lista de «Suplementos» en Hoy para
      marcarla con un toque, con su racha de días.
    - Falta decidir: ¿solo creatina o también otros suplementos (vitaminas, etc.)?
      ¿Quiere un recordatorio a una hora?

## Técnica (ver [04-tecnologia.md](04-tecnologia.md))
10. ~~¿PWA o nativa?~~ → **App web instalable (PWA)**, publicada en **GitHub Pages**.
11. ~~¿Dónde se guardan los datos?~~ → **En el teléfono**, con exportar/importar respaldo.
12. ~~¿Experiencia programando?~~ → **Mínima.** Claude escribe el código y lo explica; yo pruebo y aprendo.
