@echo off
chcp 65001 >nul
title Fix Electron Installation Error
color 0C

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     FIX ELECTRON INSTALLATION ERROR                        ║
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

echo Dang kiem tra loi Electron...
echo.

REM Xóa electron cũ nếu có
if exist "node_modules\electron\" (
    echo Dang xoa electron cu...
    rmdir /s /q "node_modules\electron" 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo OK: Da xoa electron cu
    ) else (
        echo WARNING: Khong the xoa, tiep tuc...
    )
    echo.
)

REM Xóa electron-builder cũ nếu có
if exist "node_modules\electron-builder\" (
    echo Dang xoa electron-builder cu...
    rmdir /s /q "node_modules\electron-builder" 2>nul
    echo.
)

echo Dang cai lai Electron va electron-builder...
echo    (Qua trinh nay co the mat vai phut)
echo.

REM Cài lại electron và electron-builder
call npm install electron electron-builder --save-dev --force

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CAI DAT THANH CONG!                                    ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Electron da duoc cai dat lai thanh cong!
    echo.
    echo Bay gio ban co the:
    echo   - Chay app: npm run app
    echo   - Hoac: TEST_APP.bat
    echo.
) else (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CAI DAT THAT BAI                                       ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Vui long thu:
    echo   1. Xoa thu muc node_modules hoan toan
    echo   2. Chay: npm install
    echo   3. Chay lai script nay
    echo.
)

pause
