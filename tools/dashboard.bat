@echo off
chcp 65001 >nul
title Auto-Dev Brain Dashboard
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🎨 AUTO-DEV BRAIN DASHBOARD                       ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Kiểm tra server có đang chạy không
echo 🔍 Đang kiểm tra server...
curl -s http://localhost:3000/health >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  Server chưa chạy!
    echo.
    echo 💡 Bạn có muốn khởi động server không? (Y/N)
    set /p choice="👉 "
    if /i "%choice%"=="Y" (
        echo.
        echo 🚀 Đang khởi động server...
        start "" cmd /c "cd /d %~dp0.. && node src/index.js"
        echo.
        echo ⏳ Đợi 3 giây để server khởi động...
        timeout /t 3 /nobreak >nul
    ) else (
        echo.
        echo ❌ Không thể mở Dashboard nếu server chưa chạy!
        echo.
        echo 💡 Chạy lệnh sau để khởi động server:
        echo    tools\run.bat
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ✅ Server đang chạy!
echo.
echo 🌐 Đang mở Dashboard...
echo.

REM Mở Dashboard trong browser mặc định
start http://localhost:3000

echo.
echo ✅ Dashboard đã được mở trong browser!
echo.
echo 💡 Dashboard URL: http://localhost:3000
echo.
echo 💡 Nhấn phím bất kỳ để đóng cửa sổ này...
pause >nul

