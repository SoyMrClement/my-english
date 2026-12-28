@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instala Node.js LTS primero.
  pause
  exit /b 1
)
echo Solo para una red Wi-Fi PRIVADA de confianza.
echo Cierra antes el servidor local de ABRIR_APP.cmd.
echo No abras puertos del router. Si Windows pide permiso, solo Redes privadas.
echo El acceso HTTP local no habilita grabacion de microfono ni PWA en moviles.
set /p confirm=Escribe SI para iniciar el servidor en la red local: 
if /I not "%confirm%"=="SI" exit /b
set HOST=0.0.0.0
node server.mjs
pause
