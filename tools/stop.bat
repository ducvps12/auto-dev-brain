@echo off
chcp 65001 >nul
title Stop Auto-Dev Brain Server
color 0C

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          ⏹️  STOP AUTO-DEV BRAIN SERVER                    ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Tìm và dừng process Node.js đang chạy src/index.js
echo 🔍 Đang tìm server process...
for /f "tokens=2" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    set PID=%%a
    echo.
    echo ✅ Tìm thấy process với PID: %%a
    echo.
    echo 🛑 Đang dừng server...
    taskkill /PID %%a /F >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo ✅ Server đã được dừng thành công!
    ) else (
        echo ❌ Không thể dừng server. Có thể cần quyền Administrator.
    )
    goto :done
)

echo.
echo ⚠️  Không tìm thấy server đang chạy trên port 3000
echo.

:done
echo.
pause
