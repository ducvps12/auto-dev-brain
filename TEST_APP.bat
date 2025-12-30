@echo off
chcp 65001 >nul
title Test Electron App
color 0A

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     TEST ELECTRON APP                                      ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0

REM Check if electron is installed
if not exist "node_modules\electron\" (
    echo ERROR: Electron chua duoc cai dat!
    echo.
    echo Vui long chay FIX_ELECTRON.bat truoc
    echo.
    pause
    exit /b 1
)

echo OK: Electron da duoc cai dat
echo.
echo Dang khoi dong ung dung...
echo.
echo Nhan Ctrl+C de dung ung dung
echo.

REM Start app
call npm run app

pause
