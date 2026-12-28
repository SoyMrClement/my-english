# Publicación de My English v0.4.1

Destino autorizado: cuenta GitHub **SoyMrClement** y sección Aplicaciones de **MrClement Hause**. El repositorio previsto es `my-english`. No incluir archivos del libro, la fotografía de referencia, datos personales, progreso, credenciales ni claves de firma. La mascota ilustrada sí está autorizada para publicación. El proyecto no tiene una licencia libre elegida.

## GitHub
1. Crear el repositorio público `SoyMrClement/my-english` solo desde una sesión autenticada como propietario.
2. Subir el código limpio, sin los binarios de compilación en Git. La aplicación estática usa rutas relativas y `.nojekyll`; activar GitHub Pages sobre main en la raíz.
3. Crear la release v0.4.1 con APK Android firmado, instalador Windows, ZIP Windows portable, notas y suma SHA-256. No publicar un APK de debug como release.
4. Verificar los enlaces de descarga y la versión web. Probar manualmente los instaladores en los dispositivos compatibles. La firma de Windows no es Authenticode.

## MrClement Hause
Mantener index y demás proyectos existentes. Añadir una ficha en `Aplicaciones` con descripción, enlace a la release, enlace al repositorio y acceso web una vez comprobados. No reemplazar otras secciones. My English es un proyecto educativo independiente, sin afiliación editorial, que incluye sus propios ejercicios y audios y no garantiza aprobar un examen.

## Compilación
La documentación de instalación y generación de binarios está en [INSTALACION_NATIVA.md](INSTALACION_NATIVA.md). El repositorio incluye un workflow de pruebas y compilación de artefactos de desarrollo. Las actualizaciones Android de lanzamiento requieren conservar el certificado de firma original. No publicar el almacén de claves ni sus contraseñas.

## Publicación v0.4.1

La actualización conserva identificador, certificado Android y almacenamiento. El repositorio debe recibir un commit normal sobre main (no un push forzado); compilar Windows en el flujo manual `Build Windows release` y publicar ambos binarios Windows junto con el APK firmado localmente. La versión web se actualiza mediante Pages en main. No cambiar enlaces directos de la web personal hasta verificar la publicación de los nuevos assets.
