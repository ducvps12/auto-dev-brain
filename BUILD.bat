@echo off
chcp 65001 >nul
title Auto-Dev Brain - Build Windows App
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     BUILD AUTO-DEV BRAIN WINDOWS APP                       ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if electron is installed
if not exist "node_modules\electron\" (
    echo Installing dependencies (including Electron)...
    echo.
    call npm install electron electron-builder --save-dev --ignore-scripts
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo WARNING: Some dependencies failed to install
        echo Continuing with build anyway...
        echo.
    )
)

REM Install electron-builder if not installed
if not exist "node_modules\electron-builder\" (
    echo Installing electron-builder...
    call npm install --save-dev electron-builder
)

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     Starting build process...                               ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Build Windows app
echo Building Windows executable...
call npm run build:win

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     BUILD SUCCESSFUL!                                      ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Output files are in the 'dist' folder
    echo.
    echo You can find:
    echo   - Installer: dist\Auto-Dev Brain Setup X.X.X.exe
    echo   - Portable: dist\Auto-Dev Brain X.X.X.exe
    echo.
) else (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     BUILD FAILED                                           ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Check the error messages above for details.
    echo.
)

pause
