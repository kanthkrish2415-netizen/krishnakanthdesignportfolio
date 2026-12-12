@echo off
cd /d "%~dp0"
echo Starting Krishnakanth 3D Portfolio on http://localhost:5174 ...
npm.cmd run dev -- --port 5174 --open
pause
