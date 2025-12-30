@echo off
chcp 65001 >nul
title Verify Auto-Dev Brain Setup
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🔍 VERIFYING AUTO-DEV BRAIN SETUP                ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0..

REM Run verify script
node scripts/verify-setup.js

echo.
echo.
pause
