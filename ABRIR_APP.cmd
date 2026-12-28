@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo No se ha encontrado Node.js. Abre index.html directamente o instala Node.js LTS.
  start "" "%~dp0index.html"
  pause
  exit /b
)
start "Servidor My English" cmd /k node server.mjs
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8787"
