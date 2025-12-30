@echo off
chcp 65001 >nul
title Cai RobotJS
color 0A

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     CAI DAT ROBOTJS                                        ║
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

echo LUU Y:
echo.
echo RobotJS can Visual Studio Build Tools de build.
echo.
echo Neu chua cai Build Tools, ban co the:
echo   1. Chay CAI_BUILD_TOOLS.bat de cai
echo   2. Hoac bo qua - app van chay duoc (chi mat tinh nang automation)
echo.
set /p choice="Ban muon tiep tuc cai robotjs? (Y/N): "

if /i "%choice%" NEQ "Y" (
    echo.
    echo Da huy. App van chay duoc ma khong can robotjs.
    echo.
    pause
    exit /b 0
)

echo.
echo Dang cai robotjs...
echo    (Neu chua cai Build Tools, se bao loi)
echo.

call npm install robotjs

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CAI DAT THANH CONG!                                    ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo RobotJS da duoc cai dat thanh cong!
    echo Bay gio app co day du tinh nang automation.
    echo.
) else (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CAI DAT THAT BAI                                       ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo Loi: Khong the build robotjs
    echo.
    echo Nguyen nhan co the:
    echo   - Chua cai Visual Studio Build Tools
    echo   - Thieu workload "Desktop development with C++"
    echo.
    echo Giai phap:
    echo   1. Chay CAI_BUILD_TOOLS.bat de cai Build Tools
    echo   2. Sau do chay lai script nay
    echo.
    echo Hoac bo qua - app van chay duoc ma khong can robotjs
    echo (chi mat tinh nang automation man hinh)
    echo.
)

pause
