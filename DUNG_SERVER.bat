@echo off
chcp 65001 >nul
title Dung Server Auto-Dev Brain
color 0C

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     DUNG SERVER AUTO-DEV BRAIN                             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

setlocal enabledelayedexpansion

echo Dang tim process dang dung port 3000...
echo.

set FOUND=0
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    set PID=%%a
    if not "!PID!"=="" (
        set FOUND=1
        echo WARNING: Tim thay process !PID! dang dung port 3000
        echo Dang dung process !PID!...
        taskkill /F /PID !PID! >nul 2>&1
        if !ERRORLEVEL! EQU 0 (
            echo OK: Da dung process !PID!
        ) else (
            echo WARNING: Khong the dung process !PID!
            echo Thu chay voi quyen Administrator
        )
        echo.
    )
)

REM Also kill any node processes
for /f "tokens=2" %%a in ('tasklist ^| findstr node.exe') do (
    set NODE_PID=%%a
    if not "!NODE_PID!"=="" (
        echo Tim thay Node.js process !NODE_PID!
        netstat -ano | findstr :3000 | findstr !NODE_PID! >nul 2>&1
        if !ERRORLEVEL! EQU 0 (
            echo Dang dung Node.js process !NODE_PID!...
            taskkill /F /PID !NODE_PID! >nul 2>&1
            if !ERRORLEVEL! EQU 0 (
                echo OK: Da dung Node.js process
            )
        )
    )
)

if !FOUND! EQU 0 (
    echo OK: Khong tim thay process nao dang dung port 3000
)

echo.
pause
