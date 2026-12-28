# Arquitectura técnica

## Archivos

```text
aprobar-ingles/
├── index.html              Estructura de la SPA
├── styles.css              Layout responsive, tema claro/oscuro
├── data.js                 Currículo, preguntas, audios y modelos
├── app.js                  Vistas, navegación, corrección y persistencia
├── manifest.webmanifest    Metadatos de PWA
├── sw.js                   Caché offline de recursos y soporte de rangos de audio
├── server.mjs              Servidor estático local Node.js
├── ABRIR_APP.cmd           Lanzador Windows
├── INSTALAR_EN_D.ps1       Instalador de carpeta sin sobrescritura
├── assets/
│   ├── icon*.png           Iconos de la aplicación
│   ├── audio/              20 MP3 de comprensión auditiva
│   └── words/              222 MP3 de pronunciación
├── scripts/                Regeneración de audios
├── tests/                  Pruebas automáticas y smoke test navegador
├── docs/                   Documentación técnica y curricular
├── package.json            Comandos npm
├── .gitignore
├── .nojekyll
└── CHANGELOG.md
```

## Modelos

- Unidad: id, títulos en ambos idiomas, gramática, explicación, ejemplo, vocabulario, tres preguntas, dos listenings y writing.
- Palabra: id estable, término inglés, español, IPA. Su archivo de audio coincide con el id.
- Listening: id estable, dificultad, título, guion original, traducción y tres preguntas.
- Pregunta: texto, respuesta, opciones. Las opciones se mezclan al comenzar la sesión. En modo escrito se normalizan mayúsculas, espacios y acentos.
- Writing: tipo, enunciado, estructura, expresiones, modelo, traducción y criterios de autoevaluación.

## Persistencia

Clave localStorage: `aprobar-ingles-v01`. El estado contiene resultados de palabras, intentos, base completada, borradores, errores y tema. Se exporta como JSON de versión 1. No almacena credenciales ni datos de terceros. La importación sustituye los datos locales tras confirmación.

Una palabra se considera consolidada después de dos aciertos desde el último fallo. Un listening y una lección de gramática se consideran superados a partir de 70% (en una prueba de tres preguntas equivale a tres aciertos). Las lecciones básicas se completan a partir de 67% redondeado. Un writing se marca revisado cuando se comprueban todos sus criterios y tiene al menos diez palabras; no se verifica calidad lingüística ni se concede aprobado. El progreso por unidad promedia las cuatro áreas. En el examen, el resultado numérico es exclusivamente objetivo (listening, vocabulario y gramática); el writing es una práctica aparte.

## Audio

Generado con el filtro Flite de FFmpeg a partir de guiones originales escritos para esta app. Voces sintéticas slt y rms para listening y slt para palabras; mono a 24 kHz. No es el audio oficial ni una recreación exacta. La pronunciación de las siglas y nombres propios puede necesitar futuras mejoras. Los MP3 son reproducibles directamente y no requieren una voz del sistema. Si falla un clip de vocabulario, se intenta síntesis del navegador. El control de velocidad usa HTMLAudioElement.

## PWA y mantenimiento

El service worker intenta cachear los 251 recursos de app, iconos y audios. Se recomienda HTTPS en producción o localhost. En cada actualización: modificar nombre de caché, ajustar el array de cantidades si se añaden o quitan palabras, regenerar audios, ejecutar pruebas y comprobar una instalación limpia, actualización desde una anterior y reproducción offline. El cacheo puede fallar en dispositivos con almacenamiento insuficiente o políticas restrictivas.

La app no necesita un backend. El servidor de desarrollo utiliza Node.js 18+, escucha solo en 127.0.0.1 y permite solicitudes de rango para audio. No usarlo como servidor público de producción; subir los ficheros estáticos a un proveedor HTTPS.

## Ampliación v0.2.0

- `b1-data.js`: 36 lecciones repartidas por A0/A1/A2/B1; 8 colecciones léxicas adicionales; tabla de 56 verbos irregulares. El índice de vocabulario deduplica las parejas exactas inglés/español y asigna `bw1…bw994`. Añadir nuevos datos al final para conservar el orden de IDs; no insertar lecciones o palabras antes de las existentes sin migración.
- `b1-ipa.js`: transcripciones aproximadas estadounidenses generadas mediante correspondencia entre teléfonos del léxico Flite/CMU e IPA, sin estrés silábico; no se consideran fonética certificada.
- `b1-app.js`: rutas por hash `#b1/route/A0` y `#b1lesson/b1/grammar`; pruebas reutilizan el motor común.
- La clave de almacenamiento se mantiene como `aprobar-ingles-v01` y el formato de exportación como versión 1. Campos nuevos opcionales `b1Drafts`, `b1Speaking`, `lastSeen`, `dueAt`, `lesson`, `reading` y `wordAudio`. Al cargar una copia anterior se completan campos ausentes. Los IDs ASIR no cambian.
- Las lecciones generales combinan avance de vocabulario, gramática, lectura, audición, writing y speaking. Superar una prueba significa >=70% de respuestas; marcar writing/speaking es autoevaluación y no representa una nota. Calendario de revisión 1/3/7/14/30 días tras aciertos consecutivos, inmediata tras fallo. El diagnóstico de 20 preguntas es exclusivamente gramatical.
- Writing usa recuento de palabras y patrones limitados, no IA remota. Speaking usa MediaRecorder cuando el navegador y contexto seguro lo admiten. Audio, foto y URL temporal se mantienen en memoria; se puede descargar audio de forma voluntaria.
- Caché: 1320 rutas, 1308 MP3. Instalación por grupos de 40 para reducir conexiones simultáneas. Regenerar el manifiesto con `node scripts/generate-cache.mjs` y cambiar identificador de caché al cambiar código o recursos.
- Móvil: CSS responsive con menú lateral plegable, tarjetas de niveles a dos columnas, pestañas en rejilla y controles de 44px. HTTPS o localhost para micrófono/PWA. El nuevo lanzador LAN requiere confirmación y solo sirve archivos estáticos públicos del proyecto, no documentación, copias de progreso ni código de servidor. Es exclusivamente para Wi-Fi privada.
- Instalador D: copia a directorio temporal, conserva versión anterior con fecha y restaura la anterior si falla el cambio de nombre final. No cambia localStorage, que pertenece al navegador. No se ha ejecutado en Windows en el entorno de desarrollo.
