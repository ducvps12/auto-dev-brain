@echo off
chcp 65001 >nul
title Fix Electron Installation
color 0E

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     FIX ELECTRON INSTALLATION                              ║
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

echo Installing Electron and electron-builder...
echo.

REM Xóa electron cũ nếu có lỗi
if exist "node_modules\electron\" (
    echo Dang xoa electron cu (neu co loi)...
    rmdir /s /q "node_modules\electron" 2>nul
)

REM Install electron and electron-builder (bỏ qua robotjs vì cần Visual Studio)
call npm install electron electron-builder --save-dev --force

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     INSTALLATION SUCCESSFUL!                               ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo You can now run the app with:
    echo   npm run app
    echo.
    echo Or build Windows executable with:
    echo   npm run build:win
    echo   or
    echo   BUILD.bat
    echo.
) else (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     INSTALLATION FAILED                                    ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Check the error messages above for details.
    echo.
)

pause
