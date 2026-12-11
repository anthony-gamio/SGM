@echo off
title Parroquia San Gregorio Magno - Servidor Local
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
  if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" (
    set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
  ) else if exist "C:\Users\apgam\.gemini\antigravity\brain\b7e3eba6-e29f-41c9-a566-ad5d16a6751e\scratch\node-v22.14.0-win-x64\node.exe" (
    set "PATH=C:\Users\apgam\.gemini\antigravity\brain\b7e3eba6-e29f-41c9-a566-ad5d16a6751e\scratch\node-v22.14.0-win-x64;%PATH%"
  )
)

echo ==============================================================
echo   Parroquia San Gregorio Magno - Mangomarca (Sitio Web)
echo   Abriendo en http://localhost:5173/SGM/
echo ==============================================================
start "" "http://localhost:5173/SGM/"
call npm.cmd run dev
pause
