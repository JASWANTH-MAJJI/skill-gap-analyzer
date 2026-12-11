@echo off
echo Starting SKILLMAP dev server...
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "%~dp0"
npm run dev
pause
