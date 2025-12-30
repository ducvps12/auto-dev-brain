@echo off
chcp 65001 >nul
title Restart Auto-Dev Brain Server
color 0E

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🔄 RESTARTING AUTO-DEV BRAIN SERVER              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0..

REM Stop server
echo 🛑 Stopping server...
call tools\stop.bat

REM Wait 2 seconds
timeout /t 2 /nobreak >nul

REM Start server
echo.
echo ▶️  Starting server...
call tools\run.bat
