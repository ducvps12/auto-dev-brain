@echo off
chcp 65001 >nul
title Start Auto-Pilot Real
color 0A

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🤖 AUTO-PILOT REAL - STARTING                    ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Brain server is running
echo 🔍 Checking Brain server...
curl -s http://localhost:3000/health >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  WARNING: Brain server is not running!
    echo.
    echo Starting Brain server...
    cd /d %~dp0..
    start "Brain Server" cmd /c "npm run dev"
    echo.
    echo ⏳ Waiting for server to start (5 seconds)...
    timeout /t 5 /nobreak >nul
)

echo ✅ Brain server is running
echo.

REM Check if Kiro IDE is running
echo 🔍 Checking Kiro IDE...
tasklist /FI "IMAGENAME eq Kiro.exe" 2>NUL | find /I /N "Kiro.exe">NUL
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  WARNING: Kiro IDE is not running!
    echo.
    echo Please start Kiro IDE manually, then press any key...
    pause >nul
)

echo ✅ Kiro IDE is running
echo.

REM Start AutoHotkey script
echo 🚀 Starting Auto-Pilot...
echo.

cd /d %~dp0..
if exist "tools\autopilot-advanced.ahk" (
    REM Tìm AutoHotkey v2
    if exist "C:\Program Files\AutoHotkey\v2\AutoHotkey.exe" (
        start "" "C:\Program Files\AutoHotkey\v2\AutoHotkey.exe" "tools\autopilot-advanced.ahk"
    ) else if exist "C:\Program Files\AutoHotkey\v2\AutoHotkey64.exe" (
        start "" "C:\Program Files\AutoHotkey\v2\AutoHotkey64.exe" "tools\autopilot-advanced.ahk"
    ) else (
        REM Chạy file .ahk trực tiếp (Windows sẽ tự động mở với AutoHotkey nếu đã cài)
        start "" "tools\autopilot-advanced.ahk"
    )
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║          ✅ AUTO-PILOT STARTED!                           ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo 💡 Press F8 in Kiro IDE to start/stop Auto-Pilot
    echo.
    echo 📊 Monitor:
    echo    - Kiro IDE window (watch AI paste prompts)
    echo    - Brain server terminal (see logs)
    echo    - Dashboard: http://localhost:3000
    echo.
) else (
    echo.
    echo ❌ ERROR: autopilot-advanced.ahk not found!
    echo.
    echo Please make sure the file exists in the current directory.
    echo.
)

pause
