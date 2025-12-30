@echo off
chcp 65001 >nul
title Auto-Dev Brain Server
color 0A

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🧠 AUTO-DEV BRAIN SERVER                          ║
echo ║          Starting server...                                ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0..

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ❌ ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
)

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  WARNING: .env file not found!
    echo.
    echo Creating .env from .env.example...
    if exist ".env.example" (
        copy .env.example .env >nul
        echo.
        echo ⚠️  IMPORTANT: Please edit .env file and add your MEGALLM_API_KEY
    ) else (
        echo.
        echo ❌ ERROR: .env.example not found!
    )
    echo.
    pause
)

REM Start server
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          ✅ SERVER STARTING...                             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Server will start at: http://localhost:3000
echo 🎨 Dashboard will open automatically in your browser
echo.
echo 💡 Press Ctrl+C to stop the server
echo.

REM Wait 2 seconds then open browser
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000"

REM Start Node.js server
node src/index.js

REM If server stops
echo.
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          ⏹️  SERVER STOPPED                                ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
pause
