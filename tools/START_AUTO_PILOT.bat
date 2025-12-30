@echo off
chcp 65001 >nul
title Auto-Pilot - Tự Động Điều Khiển Kiro IDE
color 0E

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🤖 AUTO-PILOT - TỰ ĐỘNG ĐIỀU KHIỂN                ║
echo ║          Tự động xem màn hình và nhập prompt               ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chuyển về thư mục gốc
cd /d %~dp0..

REM Kiểm tra AutoHotkey đã cài chưa (nhiều cách)
set AHK_FOUND=0

REM Cách 1: Kiểm tra trong PATH
where autohotkey >nul 2>nul
if %ERRORLEVEL% EQU 0 set AHK_FOUND=1

REM Cách 2: Kiểm tra file association (.ahk)
if %AHK_FOUND% EQU 0 (
    assoc .ahk >nul 2>nul
    if %ERRORLEVEL% EQU 0 set AHK_FOUND=1
)

REM Cách 3: Kiểm tra Program Files (tìm bất kỳ file .exe nào)
if %AHK_FOUND% EQU 0 (
    if exist "C:\Program Files\AutoHotkey" set AHK_FOUND=1
    if exist "C:\Program Files (x86)\AutoHotkey" set AHK_FOUND=1
)

REM Cách 4: Kiểm tra LocalAppData
if %AHK_FOUND% EQU 0 (
    if exist "%LOCALAPPDATA%\Programs\AutoHotkey\AutoHotkey.exe" set AHK_FOUND=1
)

REM Nếu không tìm thấy, thử chạy file .ahk trực tiếp (Windows sẽ tự động mở)
if %AHK_FOUND% EQU 0 (
    echo ⚠️  Không tìm thấy AutoHotkey trong PATH
    echo.
    echo 💡 Đang thử chạy file .ahk trực tiếp...
    echo    (Nếu AutoHotkey đã cài, Windows sẽ tự động mở)
    echo.
)

echo ✅ Sẵn sàng chạy Auto-Pilot
echo.

REM Kiểm tra Brain server có chạy không
echo 🔍 Đang kiểm tra Brain server...
curl -s http://localhost:3000/health >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  Brain server chưa chạy!
    echo.
    echo 💡 Bạn có muốn khởi động server không? (Y/N)
    set /p start_server="👉 "
    if /i "%start_server%"=="Y" (
        echo.
        echo 🚀 Đang khởi động Brain server...
        start "" cmd /c "cd /d %~dp0.. && node src/index.js"
        echo.
        echo ⏳ Đợi 3 giây để server khởi động...
        timeout /t 3 /nobreak >nul
    ) else (
        echo.
        echo ❌ Cần Brain server để chạy Auto-Pilot!
        echo.
        echo 💡 Chạy lệnh sau để khởi động server:
        echo    tools\run.bat
        echo.
        pause
        exit /b 1
    )
)

echo ✅ Brain server đang chạy
echo.

REM Kiểm tra Kiro IDE có chạy không
echo 🔍 Đang kiểm tra Kiro IDE...
tasklist /FI "IMAGENAME eq Kiro.exe" 2>NUL | find /I /N "Kiro.exe">NUL
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  Kiro IDE chưa chạy!
    echo.
    echo 💡 Vui lòng mở Kiro IDE, sau đó nhấn phím bất kỳ...
    pause >nul
)

echo ✅ Kiro IDE đang chạy
echo.

REM Kiểm tra file AutoHotkey script
if not exist "tools\autopilot-advanced.ahk" (
    echo ❌ Không tìm thấy file autopilot-advanced.ahk!
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          ✅ SẴN SÀNG KHỞI ĐỘNG AUTO-PILOT!                ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 📋 Hướng dẫn sử dụng:
echo.
echo   1. Auto-Pilot sẽ tự động:
echo      ✅ Request task từ Brain server
echo      ✅ Paste prompt vào Kiro IDE
echo      ✅ Đợi Kiro thực hiện (10 giây)
echo      ✅ Báo cáo kết quả
echo      ✅ Lặp lại liên tục
echo.
echo   2. Điều khiển:
echo      🔴 Nhấn F8 để BẬT/TẮT Auto-Pilot
echo      🔴 Nhấn F8 lần nữa để dừng
echo.
echo   3. Monitor:
echo      👀 Xem Kiro IDE window (xem AI paste prompts)
echo      👀 Xem Brain server terminal (xem logs)
echo      👀 Xem Dashboard: http://localhost:3000
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🚀 ĐANG KHỞI ĐỘNG AUTO-PILOT...                   ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Chạy AutoHotkey script
REM Tìm AutoHotkey v2 (đã cài ở C:\Program Files\AutoHotkey\v2\)
set AHK_PATH=
if exist "C:\Program Files\AutoHotkey\v2\AutoHotkey.exe" (
    set AHK_PATH=C:\Program Files\AutoHotkey\v2\AutoHotkey.exe
) else if exist "C:\Program Files\AutoHotkey\v2\AutoHotkey64.exe" (
    set AHK_PATH=C:\Program Files\AutoHotkey\v2\AutoHotkey64.exe
) else if exist "C:\Program Files (x86)\AutoHotkey\v2\AutoHotkey.exe" (
    set AHK_PATH=C:\Program Files (x86)\AutoHotkey\v2\AutoHotkey.exe
)

if not "%AHK_PATH%"=="" (
    start "" "%AHK_PATH%" "tools\autopilot-advanced.ahk"
) else (
    REM Chạy file .ahk trực tiếp (Windows sẽ tự động mở với AutoHotkey nếu đã cài)
    start "" "tools\autopilot-advanced.ahk"
)

echo.
echo ✅ Auto-Pilot đã được khởi động!
echo.
echo 💡 Nhấn F8 trong Kiro IDE để bắt đầu Auto-Pilot
echo.
echo 💡 Nhấn phím bất kỳ để đóng cửa sổ này (Auto-Pilot vẫn chạy)...
pause >nul

