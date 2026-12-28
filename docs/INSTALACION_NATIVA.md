# My English v0.4.1 — aplicaciones instalables

El mismo contenido de la academia A0–B1 y ASIR se distribuye en Android, Windows y web. Android y Windows ejecutan una interfaz local embebida, no una web remota ni un acceso directo. Los audios y recursos se instalan con la aplicación. La app no necesita un servidor de Node.js ni conexión para las actividades incluidas. Los enlaces a recursos externos sí necesitan conexión.

## Android (APK)

- Android 8.0 o posterior (API 26+); APK universal sin código nativo por arquitectura.
- Descarga el archivo APK desde la publicación del proyecto o la entrega privada.
- Ábrelo desde Descargas. Android puede pedir que permitas instalar aplicaciones desde esa fuente; revisa el origen antes de aceptar. No desactives Play Protect.
- La única autorización funcional solicitada por la aplicación es el micrófono, solo cuando inicias una grabación. Puedes rechazarla y seguir estudiando.
- Para cambiar de dispositivo, exporta e importa el JSON del progreso. El progreso no se sincroniza automáticamente.
- Las futuras actualizaciones deben llevar el mismo identificador y certificado de firma. La clave privada y sus contraseñas no pertenecen al repositorio.

## Windows

- Windows 10/11 de 64 bits (x64). El instalador NSIS instala Electron con la aplicación, crea accesos directos y permite elegir carpeta. No requiere instalar Node.js.
- Selecciona **D:\My English** cuando el instalador detecte el disco D:; puedes usar otra carpeta si no existe.
- El ZIP portable contiene los ejecutables y las DLL necesarias. Extrae todo, sin separar el EXE de sus archivos de soporte. Para usarlo desde D:, extrae su contenido ahí y abre **My English.exe**.
- El progreso nativo se guarda en la carpeta `My English Data` junto al ejecutable si permite escritura. Si no es posible, Electron utiliza su carpeta de usuario. Para migrar desde la web, exporta el JSON desde Progreso e impórtalo en la nueva app.
- El EXE no dispone de certificado Authenticode comercial. Windows puede mostrar una advertencia de reputación de editor desconocido; verifica el origen y el SHA-256, no desactives las protecciones del sistema.

## Compilación reproducible

### Android
Con JDK 17 y Android SDK Platform 35, Build Tools 35.0.0, Gradle 8.10.2:

```bash
cd android
gradle :app:assembleDebug     # APK de prueba, no para actualizaciones de lanzamiento
# Configura MY_ENGLISH_KEYSTORE, MY_ENGLISH_STORE_PASSWORD y opcionalmente
# MY_ENGLISH_KEY_ALIAS / MY_ENGLISH_KEY_PASSWORD sin escribirlos en el código:
gradle :app:assembleRelease   # APK firmado si las variables anteriores están definidas
```

Alternativamente, desde la raíz, `scripts/build-android-local.sh <directorio>` crea y verifica un APK firmado directamente con aapt2, javac, d8, zipalign y apksigner. Requiere JAVA_HOME, ANDROID_HOME y el almacén de claves de firma. No compartir la clave ni su contraseña.

### Windows
```bash
cd desktop
npm ci
npm run dist
```

Electron y electron-builder están fijados en package-lock.json. El proceso genera instalador y ZIP para Windows x64, con archivos web empaquetados en recursos locales. El código de Electron no tiene acceso a Node desde la interfaz, restringe navegación y permisos, y emplea un protocolo local seguro para audio, grabación y almacenamiento.

## Verificación

- Las pruebas de datos y lógica se ejecutan con `npm test`.
- El APK se verifica con `apksigner verify --verbose` y `zipalign -c -P 16 4`.
- El ejecutable de Windows se inspecciona como PE x64 y se valida el ZIP.
- Se debe completar una prueba manual en un teléfono Android y un PC Windows real: arranque, navegación, listening, progreso tras cerrar, importación/exportación, micrófono y desinstalación. La compilación se realizó desde Linux.

El contenido no es oficial ni garantiza una calificación de B1.

### Instalador NSIS desde Linux sin Wine

Si la compilación Windows mediante electron-builder no puede finalizar el instalador por falta de Wine, primero genera `electron-builder --win dir zip --x64` y después usa NSIS con el archivo `desktop/standalone-installer.nsi`. Desde `desktop`:

```bash
makensis -DOUTPUT="$(pwd)/dist/My-English-0.4.1-Windows-Setup-x64.exe" -DPAYLOAD="$(pwd)/dist/win-unpacked" standalone-installer.nsi
```

El desinstalador conserva la carpeta de progreso local. Revisa la lista de archivos instalados al cambiar la versión de Electron.

### Actualización v0.4.1 sobre v0.4.0

- Android: instalar el APK firmado v0.4.1 sobre v0.4.0 sin desinstalar. Mismo ID de paquete y mismo certificado; se aumenta versionCode a 41.
- Windows: cerrar My English, ejecutar el instalador y seleccionar la misma carpeta que contiene `My English.exe` y `My English Data`. El instalador conserva la ruta de registro y no borra los datos. Si usas el ZIP portable, haz una copia de progreso y extrae los archivos encima de la carpeta de la instalación existente sin borrar `My English Data`.
- Web: la versión del service worker cambia a 0.4.1 y conserva el almacenamiento local de la misma URL.
- Si se construye desde GitHub Actions, el flujo `release-windows.yml` usa NSIS con el instalador original para conservar su directorio y registro.
