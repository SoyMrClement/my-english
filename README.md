# My English — Academia A0–B1 y ASIR

**Versión 0.4.0 · 28/12/2026 · Proyecto educativo independiente**

My English es el nombre visible de Aprobar Inglés desde la v0.2.1. Se mantiene la carpeta, identificador PWA y clave localStorage anteriores para conservar compatibilidad. Nombre elegido por el creador por coherencia con My Nexus; disponibilidad de marca y dominio no comprobada.

Una academia interactiva con dos itinerarios independientes: aprender inglés general desde cero y preparar el inglés técnico del libro de ASIR. Está pensada para practicar una hora al día. Los niveles A0, A1, A2 y B1 son orientativos: la aplicación no certifica el nivel ni garantiza aprobar un examen.

## Aplicaciones instalables (Android y Windows)

- **Android:** APK universal para Android 8 o posterior. Descarga el APK de la publicación de la versión e instálalo en el dispositivo.
- **Windows:** instalador EXE para Windows 10/11 x64 y ZIP portable (ejecutable de escritorio real). Instala en `D:\My English` o extrae el ZIP en D: si así lo prefieres. No requiere Node.js, navegador externo ni servidor.
- **Web:** compatible con ordenadores y móviles; se puede alojar en GitHub Pages.
- Todos los MP3 y actividades están incluidos en las apps instalables. El progreso es local; usa exportar/importar JSON para transferirlo entre instalaciones.

Consulta la [guía de instalación y compilación nativa](docs/INSTALACION_NATIVA.md), incluida la advertencia de firma de Windows y las pruebas manuales pendientes.

### Desarrollo web (opcional)

El servidor anterior sigue disponible con `npm start` o `ABRIR_APP.cmd` si tienes Node.js 18+. Si usabas la versión web, exporta tu progreso JSON antes de cambiar a la aplicación instalada. Los antiguos scripts INSTALAR_EN_D y ABRIR_EN_MOVIL son solo para la edición web de desarrollo.

## Contenido de v0.2

| Área | Inglés general A0–B1 | Inglés técnico ASIR |
|---|---:|---:|
| Lecciones/unidades | 36 (6 A0, 10 A1, 10 A2, 10 B1) | 10 unidades + 14 lecciones base |
| Vocabulario y pronunciación | 994 entradas en lecciones y 8 bancos extra | 222 entradas |
| Listening original | 36 audios con preguntas + 36 lecturas narradas con preguntas del reading | 20 audios |
| Reading | 36 textos originales con traducción | No separado del contenido de las unidades |
| Writing | 36 enunciados, modelos y traducciones | 10 tipos con modelo |
| Speaking | 72 consignas, grabación local, cronómetro, descripción de imagen propia | No separado |
| Preguntas objetivas escritas a mano | 384 de gramática, lectura y audio | 132 de base, gramática y escucha |
| Verbos irregulares | 56 con tabla y test variable | — |

En total: 1216 entradas léxicas (puede haber coincidencias entre itinerarios), 92 audios de texto y 1308 archivos MP3. Los tests de vocabulario, verbos irregulares y dictados se generan a partir de los datos; no se contabilizan como preguntas únicas redactadas. Las prácticas tienen dificultad progresiva, explicaciones en castellano, tarjetas, test escritos, corrección inmediata, traducciones, repaso espaciado (1, 3, 7, 14 y 30 días) y un diagnóstico gramatical orientativo.

La ruta recomienda la siguiente competencia en cada nivel. Los simulacros incluyen 32 preguntas de reading y 25 de listening, más writing y speaking manuales; son prácticas originales inspiradas en B1 Preliminary, no copias ni una evaluación oficial. La corrección de writing es local (recuento, algunos patrones básicos y autoevaluación); no entiende completamente la redacción ni evalúa la pronunciación. Las grabaciones no se envían a ningún servidor: se pueden escuchar o descargar durante la sesión. 

## Estudiar con la aplicación

1. Empieza por A0 y realiza la prueba de diagnóstico solo si quieres medir tus conceptos básicos.
2. Sigue la lección recomendada. Combina gramática, vocabulario, lectura, audio, redacción y expresión oral.
3. Usa el repaso programado al iniciar cada sesión.
4. Al llegar a B1, practica simulacros y pide evaluación humana de writing y speaking. No te limites a memorizar respuestas.
5. Alterna con las unidades de ASIR según el temario real de tu examen. Cuando estén disponibles, habrá que adaptar ejercicios a fotografías de pruebas anteriores.

## Teacher Ainara · ayuda y retos diarios

En **Ayuda · Ainara** encontrarás a la mascota, una explicación adaptada a la siguiente lección y once guías sobre gramática, vocabulario, listening, reading, writing, speaking, ASIR, simulacros y uso de la app. Cada día propone tres mini retos por itinerario: cinco palabras, un listening y una actividad rotatoria (gramática, reading, writing, speaking o dictado según la ruta). Los retos objetivos se marcan al alcanzar el número de aciertos indicado; writing y speaking requieren autoevaluación explícita. Los planes se fijan al abrirlos por día local, el progreso se conserva y la racha cuenta un solo día aunque completes ambos itinerarios. Funciona sin servidor de IA ni cuentas.

La mascota es una ilustración cartoon creada para My English. Se ha confirmado el permiso para publicar la ilustración; la foto de referencia original **no** se distribuye.

## Apariencia

La versión 0.2.1 utiliza verde bosque, marfil y salvia, con un inicio centrado en los dos itinerarios, tarjetas de competencias y navegación inferior en móvil. El modo oscuro sigue disponible. Puede generarse una vista previa independiente con `node scripts/generate-preview.mjs`; no contiene MP3 ni usa el almacenamiento principal.

## Documentación

- [Instalación Android/Windows](docs/INSTALACION_NATIVA.md)
- [Arquitectura](docs/ARQUITECTURA.md)
- [Identidad visual y diseño](docs/DISENO.md)
- [Teacher Ainara](docs/TEACHER_AINARA.md)
- [Plan de publicación en GitHub y MrClement Hause](docs/PUBLICACION.md)
- [Fuentes y alcance pedagógico](docs/FUENTES.md)
- [Hoja de ruta](docs/ROADMAP.md)
- [Pruebas](docs/PRUEBAS.md)
- [Historial](CHANGELOG.md)

## Desarrollo

```bash
npm start
npm test
node scripts/generate-audio.mjs
node scripts/generate-cache.mjs
```

Proyecto estático sin framework, dependencias, backend ni cuentas. `data.js` contiene ASIR; `b1-data.js` contiene el itinerario general; `b1-ipa.js` aporta fonética aproximada; `b1-app.js` y `app.js` implementan las vistas. Los MP3 son estáticos. FFmpeg con Flite solo es necesario para regenerar audio. Los IDs existentes son estables: no renumerar vocabulario al añadir entradas.

## Privacidad y publicación

El PDF del libro, Teacher's Book, grabaciones oficiales, ilustraciones y solucionarios no se incluyen en el proyecto. El material y los audios son originales. El libro se usa como referencia temática; no existe afiliación editorial. Los enlaces a recursos externos abren páginas de terceros. El código se distribuye sin una licencia de software libre explícita por el momento; no se presuponen derechos de redistribución o modificación.

Esta versión es una ampliación importante, no todavía el objetivo de 3000+ palabras, 200+ listenings y 100+ tareas de expresión de cada tipo. Se requiere más práctica, revisión fonética y lingüística y validación real del nivel.
