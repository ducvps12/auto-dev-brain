@echo off
chcp 65001 >nul
title Auto-Dev Brain - Chay Du An
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     AUTO-DEV BRAIN - CHAY TOAN BO DU AN                    ║
echo ║     Mot cu click de chay tat ca!                           ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0

REM Enable delayed expansion
setlocal enabledelayedexpansion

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

echo Dang kiem tra va chuan bi...
echo.

REM Step 1: Check and kill process using port 3000
echo [1/5] Kiem tra port 3000...
set PORT_IN_USE=0
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    set PID=%%a
    if not "!PID!"=="" (
        set PORT_IN_USE=1
        echo    WARNING: Port 3000 dang duoc su dung boi process !PID!
        echo    Dang dung process !PID!...
        taskkill /F /PID !PID! >nul 2>&1
        if !ERRORLEVEL! EQU 0 (
            echo    OK: Da dung process !PID!
        ) else (
            echo    WARNING: Khong the dung process !PID! (co the can quyen admin)
            echo    Thu chay script voi quyen Administrator
        )
    )
)

REM Also check for any node processes that might be running the server
for /f "tokens=2" %%a in ('tasklist ^| findstr node.exe') do (
    set NODE_PID=%%a
    if not "!NODE_PID!"=="" (
        echo    Tim thay Node.js process !NODE_PID!
        REM Check if this process is using port 3000
        netstat -ano | findstr :3000 | findstr !NODE_PID! >nul 2>&1
        if !ERRORLEVEL! EQU 0 (
            echo    Dang dung Node.js process !NODE_PID!...
            taskkill /F /PID !NODE_PID! >nul 2>&1
            if !ERRORLEVEL! EQU 0 (
                echo    OK: Da dung Node.js process
            )
        )
    )
)

if !PORT_IN_USE! EQU 0 (
    echo    OK: Port 3000 dang trong
) else (
    echo    Doi 2 giay de port duoc giai phong...
    timeout /t 2 /nobreak >nul
)
echo.

REM Step 2: Check dependencies
echo [2/5] Kiem tra dependencies...
if not exist "node_modules\" (
    echo    Dang cai dat dependencies (lan dau co the mat vai phut)...
    call npm install --ignore-scripts
    if %ERRORLEVEL% NEQ 0 (
        echo    WARNING: Mot so dependencies co the khong cai duoc (robotjs - khong sao)
    )
) else (
    echo    OK: Dependencies da co
)
echo.

REM Step 3: Check .env file
echo [3/5] Kiem tra cau hinh...
if not exist ".env" (
    echo    WARNING: File .env khong ton tai!
    if exist ".env.example" (
        echo    Dang tao .env tu .env.example...
        copy .env.example .env >nul
        echo    VUI LONG chinh sua file .env va them MEGALLM_API_KEY
        echo    App van se chay nhung mot so tinh nang co the khong hoat dong
    )
) else (
    echo    OK: File .env da co
)
echo.

REM Step 4: Check Electron (optional)
echo [4/5] Kiem tra Electron (cho desktop app)...
if not exist "node_modules\electron\" (
    echo    WARNING: Electron chua duoc cai (khong bat buoc)
    echo    Chay FIX_ELECTRON.bat neu muon dung desktop app
) else (
    echo    OK: Electron da co
)
echo.

REM Step 5: Start server
echo [5/5] Khoi dong server...
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     DA SAN SANG!                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo Server: http://localhost:3000
echo Dashboard se tu dong mo trong trinh duyet sau 3 giay
echo.
echo Nhan Ctrl+C de dung server
echo.

REM Wait 3 seconds then open browser
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"

REM Start server
node src/index.js

REM If server stops
echo.
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     SERVER DA DUNG                                          ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
pause
