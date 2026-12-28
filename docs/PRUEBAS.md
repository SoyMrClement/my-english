# Actualización visual — v0.4.1

- PASS: 25 pruebas automatizadas.
- PASS: Chromium real headless, pruebas de navegación, ejercicios, persistencia, audio, funcionamiento offline y diseños móviles de 320/390/430 px; icono interno visible en 1366/390/320 px.
- PASS: APK firmado y alineado, Android package org.mrclement.myenglish, versionCode 41. Coincide la huella SHA-256 del certificado con v0.4.0.
- PASS: ZIP Windows portable empaquetado con el nuevo recurso de icono PE, versión 0.4.1 y los nuevos recursos web, íntegro en prueba ZIP.
- Mantiene las claves localStorage, identificador Electron, protocolo local, ruta My English Data y registro NSIS original.
- Pendiente: ejecutar sobre una instalación existente física de Android y Windows; el instalador EXE se genera con el workflow manual de GitHub Actions y debe verificarse allí. No se modifican los ficheros de progreso.

---

# Actualización multiplataforma — v0.4.0

- PASS: 25 pruebas automatizadas (contenido, navegación, almacenamiento y protocolo local seguro de Windows).
- PASS: prueba real de navegador Chromium headless: navegación, quiz, listening y velocidad, escritura persistente, vocabulario, tarjetas, simulacros, caché offline y diseño móvil a 320/390/430 px.
- PASS: APK firmado y alineado, verificación de firma APK v2/v3 y etiqueta/versionado Android 8+.
- PASS: generación del ejecutable Windows x64, ZIP portable e instalador NSIS desde Linux.
- Pendiente: ejecutar el APK en un teléfono Android real y el instalador/aplicación en un PC Windows real; comprobar específicamente micrófono, copia de progreso, instalación y desinstalación. Windows no está firmado mediante Authenticode.

---

# Actualización Teacher Ainara — v0.3.0

- PASS: 22 pruebas automatizadas. Incluyen render de la ayuda, 11 temas, rutas general y ASIR, planes diarios estables, rotación por fecha, objetivos, repetición sin duplicar, autoevaluación de writing y speaking y racha.
- PASS: 1322 rutas de caché, incluida la ilustración y el módulo Teacher.
- El estado de la profesora se añade con valores por defecto a copias anteriores; se mantiene la clave localStorage.
- Pendiente: inspección real en Chrome/Edge/Android/iOS, audio, temporizador, permisos y PWA. El entorno no dispone del ejecutable Chromium.
- Pendiente: instalación en D: y aprobación de uso de la semejanza antes de publicar para terceros.

---

# Actualización visual — v0.2.1

- PASS: 16 pruebas automatizadas (incluye las dos rutas del inicio, los cinco accesos por competencia, la navegación inferior y conservación de la clave de progreso).
- PASS: generación del HTML de vista previa desde los archivos reales del proyecto.
- Pendiente: inspección visual real, pruebas de escritorio y móvil en navegador. El entorno no dispone del ejecutable Chromium necesario.
- Pendiente: instalación en D: y PWA/micrófono real. No se ha modificado ningún disco del usuario.

---

# Registro de verificación — v0.2.0

Fecha: 28/12/2026.

| Verificación | Resultado |
|---|---|
| Sintaxis JS | PASS |
| Pruebas automatizadas de contenido y runtime con DOM simulado | PASS, 15/15 |
| 36 lecciones y 8 bancos generales, 994 entradas | PASS, contenido y archivos |
| 10 unidades ASIR y 222 entradas anteriores | PASS, conservados |
| 1308 archivos MP3, ffprobe | PASS, todos contienen flujo de audio |
| Cache manifest | PASS, 1320 rutas, existentes y sin duplicados |
| Servidor local: inicio, b1-data.js | PASS, HTTP 200 |
| Petición de rango MP3 | PASS, HTTP 206 (Content-Range bytes 0-99) |
| Modo LAN: recurso público y documentación privada | PASS, HTTP 200 y HTTP 403 |
| Detección de IP privada LAN | Modo degradado probado: entorno Linux restringe os.networkInterfaces; el servidor permanece activo y muestra instrucciones ipconfig |
| Prueba visual real y PWA/micrófono | PENDIENTE: Chromium ejecutable no disponible en entorno de desarrollo |
| Windows D: y móvil real | PENDIENTE, no existe acceso al disco Windows desde este entorno |
| Revisión manual de todos los guiones, fonética y audios | PENDIENTE: no equivale a validación lingüística docente |

Las pruebas de runtime usan un DOM simulado y verifican render de todos los niveles y pestañas, las 36 lecciones en cada competencia, corrección, persistencia, compatibilidad ASIR, reading y listening B1, simulacros, repaso, writing, dictado y diagnóstico. No prueban el layout visual ni dispositivos.

## Prueba manual recomendada

1. Exporta progreso v0.1. Ejecuta el instalador D y comprueba la copia fechada.
2. Abre en el mismo navegador y URL. Comprueba que se conserva progreso ASIR.
3. En A0, realiza gramática, vocabulario, dictado y reading. Recarga y comprueba guardado.
4. Escucha un audio a 0.65×, 0.8× y 1×. Comprueba que se oculta la transcripción en modo examen.
5. Escribe, pasa la revisión, guarda checklist. Prueba speaking, micrófono, escucha, descarga y foto local.
6. Revisa las 32 preguntas del simulacro Reading y las 25 de Listening, sin corrección hasta el final.
7. Exporta/importa progreso en otro navegador. Comprueba modo claro/oscuro.
8. En Chrome/Edge devtools y móviles reales prueba anchos 320, 390 y 430 px; menú, diccionario, audio, escritura, foto y navegación.
9. Prueba LAN privada con el lanzador voluntario, luego HTTPS para PWA y micrófono. Verifica caché offline tras carga inicial y actualización desde v0.1.
10. Solicita corrección docente para confirmar calidad lingüística y nivel real.

Prueba opcional de navegador: `python tests/browser_smoke.py` con Python Playwright, Chromium instalado y servidor iniciado. Configurar CHROMIUM_PATH cuando corresponda.

---

## Registro anterior (v0.1.0)

# Registro de verificación — v0.1.0

Fecha: 28/12/2026.

| Verificación | Resultado |
|---|---|
| Sintaxis JavaScript (node --check) | PASS |
| Pruebas de datos (unidades, estructura, IDs, traducción, IPA, MP3 y manifiesto) | PASS, 5/5 |
| Pruebas de lógica bajo DOM simulado (rutas, corrección, persistencia, exam, writing, tarjetas) | PASS, 5/5 |
| Servidor Node.js en localhost | PASS, HTTP 200 para inicio |
| Petición de rango de MP3 | PASS, HTTP 206 / Content-Range |
| 222 clips + 20 listenings generados | PASS, existen, tamaño superior a 1000 bytes y duraciones validadas mediante ffprobe |
| Revisión visual en navegador real | NO EJECUTADA: ejecutable Chromium ausente en el entorno de pruebas |
| Prueba real de service worker, instalación móvil y Windows | PENDIENTE |
| Lanzador .cmd e instalador PowerShell sobre Windows D: | PENDIENTE, entorno de desarrollo Linux |
| Audición manual de todos los MP3 y revisión fonética experta | PENDIENTE |

El test de navegador está disponible opcionalmente en `tests/browser_smoke.py`. Ejecutarlo con un Chromium real, Python y Playwright, después de iniciar el servidor. Configurar CHROMIUM_PATH si la ruta no es /usr/bin/chromium. Los resultados de la lógica en un DOM simulado no equivalen a una validación de interfaz o accesibilidad completa.

## Comprobar manualmente en Windows

1. Abrir la app y comprobar 10 unidades.
2. Completar la primera lección, obtener resultado y recargar para verificar que se conserva.
3. Escuchar un audio desde el principio y la mitad, a 0.65×, 0.8× y 1×.
4. Completar listening y comprobar transcripción y corrección.
5. Escribir un borrador, salir y volver. Probar los criterios.
6. Revelar una tarjeta y marcar si se conoce. Comprobar el diccionario y la búsqueda.
7. Completar preguntas de simulacro: no debe mostrar solución hasta finalizar.
8. Exportar una copia JSON, importar y verificar los resultados.
9. Verificar adaptación a 390 px de ancho, navegación y tema oscuro.
10. Instalar la PWA si el navegador ofrece la opción y probar audio sin red después de cargar todos los recursos.
11. Revisar manualmente las 222 pronunciaciones y corregir las que resulten incorrectas.
