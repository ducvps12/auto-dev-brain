@echo off
chcp 65001 >nul
title Open Dashboard
color 0D

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🎨 OPENING DASHBOARD                              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo 🌐 Opening http://localhost:3000 in your browser...
echo.

start http://localhost:3000

timeout /t 2 /nobreak >nul
