@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Para explorar sin instalar, abre el archivo EnglishSmart_Website.html incluido junto a esta carpeta.
 echo Para editar y ejecutar el sitio con rutas completas, instala Node.js 20 o posterior.
 pause
 exit /b 1
)
node build.mjs
if errorlevel 1 exit /b 1
echo Abre http://127.0.0.1:4180/ en tu navegador.
echo Para detener el servidor, presiona Ctrl+C.
node server.mjs
pause
