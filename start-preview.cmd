@echo off
title Local Preview - Rubik Site
cd /d "%~dp0"

if not exist "node_modules\astro\astro.js" goto missing

echo.
echo  Local preview: http://localhost:4321
echo  Press Ctrl+C to stop.
echo.
call npm run dev -- --open
goto done

:missing
echo.
echo  [ERROR] node_modules not found.
echo  Run this first: npm install
echo.

:done
pause
