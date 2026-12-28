# Teacher Ainara — guía educativa de My English (v0.3.0)

## Funciones
- Ayuda con explicación de la siguiente lección, consejos rotatorios y once guías con ejemplos originales y enlaces internos.
- Selector Inglés general / ASIR. Se recomienda la primera lección que todavía requiere trabajo y se eligen audios entre temas próximos.
- Tres mini retos diarios por itinerario: cinco preguntas de vocabulario, un audio con preguntas y una actividad variable. General rota gramática, writing, reading y speaking; ASIR rota gramática, writing y dictado.
- Retos objetivos: objetivo explícito de al menos el 60% de las preguntas, redondeado al entero superior. Repetir un reto completado no aumenta el recuento. Los intentos se incorporan al historial ordinario.
- Retos de escritura: borrador y tres criterios de autoevaluación, con mínimo de palabras ajustado al nivel. No corrige semántica automáticamente. La práctica oral tiene temporizador opcional y tres criterios de autorreflexión.
- Racha: día completado si se terminan tres retos en al menos uno de los dos itinerarios; ambos cuentan una sola vez. No hay penalización ni notificaciones automáticas.
- Se regenera el plan al abrirlo en un nuevo día local del dispositivo. Se comprueba cambio de fecha cada 30 segundos si queda abierto el Inicio o la Ayuda.

## Implementación y privacidad
`teacher.js` se carga después del temario y b1-app.js y antes de app.js. Usa la clave existente de localStorage y añade `teacher:{track,days}`, sin migrar ni renumerar palabras. Cada registro diario guarda el itinerario, tema y tres tareas, con mejor resultado, número de intentos, estado y, si corresponde, borrador/checklist. La exportación/importación existente incluye estos campos. La ruta `#teacher` abre la sección de ayuda; `#teacher/mini/focus` abre una práctica de expresión.

La imagen `assets/teacher-ainara.png` es una ilustración cartoon original creada a partir de la fotografía de referencia entregada por el usuario; la foto no está incluida. Se ha confirmado la autorización de publicación de la ilustración; no se distribuye la fotografía. No se envían respuestas, fotos o datos de progreso a servicios externos en la app.

Las recomendaciones son reglas locales y explicaciones preelaboradas. Teacher Ainara no es un chat generativo, no diagnostica el nivel de inglés con fiabilidad oficial y no sustituye un profesor real.

## Vista previa
```bash
node scripts/generate-preview.mjs ../My_English_Ainara_Vista_Previa.html --teacher
```
Incluye el PNG integrado, los estilos y scripts de la app, pero no los MP3 ni el almacenamiento principal. Permite seleccionar escritorio/móvil. La app completa en D: conserva el progreso anterior a la actualización.
