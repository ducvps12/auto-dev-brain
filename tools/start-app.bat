@echo off
chcp 65001 >nul
title Auto-Dev Brain Desktop App
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🧠 AUTO-DEV BRAIN DESKTOP APP                     ║
echo ║          Đang khởi động ứng dụng desktop...               ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: Node.js chưa được cài đặt!
    echo.
    echo Vui lòng cài đặt Node.js từ: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if electron is installed
if not exist "node_modules\electron\" (
    echo 📦 Đang cài đặt Electron...
    echo.
    powershell -ExecutionPolicy Bypass -Command "npm install electron --save-dev"
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ❌ ERROR: Không thể cài đặt Electron!
        pause
        exit /b 1
    )
    echo.
    echo ✅ Electron đã được cài đặt!
    echo.
)

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          ✅ ĐANG KHỞI ĐỘNG APP...                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 💡 App sẽ tự động khởi động server khi mở
echo 🎨 Bạn có thể điều khiển tool nhanh từ app này
echo 🌐 Web dashboard vẫn có sẵn tại: http://localhost:3000
echo.

REM Start Electron app
powershell -ExecutionPolicy Bypass -Command "npm run app"

pause

