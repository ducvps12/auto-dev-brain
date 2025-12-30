@echo off
chcp 65001 >nul
title Cai Visual Studio Build Tools
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     CAI VISUAL STUDIO BUILD TOOLS                          ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo LUU Y QUAN TRONG:
echo.
echo - Visual Studio Build Tools can de build robotjs
echo - KHONG BAT BUOC - App van chay duoc ma khong can
echo - Chi can neu ban muon dung tinh nang automation
echo - File cai dat kha nang (~3-6 GB)
echo.
echo Tinh nang se mat neu khong cai:
echo   - Tu dong click chuot
echo   - Tu dong go phim
echo   - Tu dong di chuyen chuot
echo   - Cac tinh nang automation man hinh
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     Ban co muon tiep tuc?                                  ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
set /p choice="Nhan Y de tiep tuc, N de huy: "

if /i "%choice%" NEQ "Y" (
    echo.
    echo Da huy. App van chay duoc ma khong can Build Tools.
    echo.
    pause
    exit /b 0
)

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     HUONG DAN CAI DAT                                      ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo Co 2 cach cai:
echo.
echo [1] Tai va cai thu cong (Khuyen nghi)
echo [2] Dung winget (Windows 10/11)
echo.
set /p method="Chon cach (1 hoac 2): "

if "%method%"=="1" (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CACH 1: TAI VA CAI THU CONG                            ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo 1. Mo trinh duyet va truy cap:
    echo    https://visualstudio.microsoft.com/downloads/
    echo.
    echo 2. Tim phan "Tools for Visual Studio"
    echo.
    echo 3. Tai "Build Tools for Visual Studio 2022"
    echo.
    echo 4. Chay file installer
    echo.
    echo 5. Chon workload: "Desktop development with C++"
    echo.
    echo 6. Dam bao cac components sau duoc chon:
    echo    - MSVC v143 - VS 2022 C++ x64/x86 build tools
    echo    - Windows 10/11 SDK
    echo    - C++ CMake tools for Windows
    echo.
    echo 7. Click "Install" va cho hoan thanh
    echo.
    echo 8. Sau khi cai xong, chay: npm install
    echo.
    echo Dang mo trinh duyet...
    start https://visualstudio.microsoft.com/downloads/
    echo.
    pause
    exit /b 0
)

if "%method%"=="2" (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║     CACH 2: DUNG WINGET                                    ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    
    REM Check if winget is available
    where winget >nul 2>nul
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Winget khong co san tren he thong nay
        echo.
        echo Vui long dung Cach 1 (tai va cai thu cong)
        echo.
        pause
        exit /b 1
    )
    
    echo WARNING: Cach nay se cai tu dong, co the mat 15-30 phut
    echo.
    set /p confirm="Ban co chac muon tiep tuc? (Y/N): "
    
    if /i "%confirm%" NEQ "Y" (
        echo Da huy.
        pause
        exit /b 0
    )
    
    echo.
    echo Dang cai Visual Studio Build Tools...
    echo    (Qua trinh nay co the mat 15-30 phut)
    echo.
    
    winget install Microsoft.VisualStudio.2022.BuildTools --override "--add Microsoft.VisualStudio.Workload.VCTools --quiet --norestart"
    
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo ╔════════════════════════════════════════════════════════════╗
        echo ║     CAI DAT THANH CONG!                                    ║
        echo ╚════════════════════════════════════════════════════════════╝
        echo.
        echo Bay gio ban co the cai robotjs:
        echo   npm install robotjs
        echo.
        echo Hoac cai lai tat ca dependencies:
        echo   npm install
        echo.
    ) else (
        echo.
        echo ╔════════════════════════════════════════════════════════════╗
        echo ║     CAI DAT THAT BAI                                       ║
        echo ╚════════════════════════════════════════════════════════════╝
        echo.
        echo Vui long thu Cach 1 (tai va cai thu cong)
        echo.
    )
    
    pause
    exit /b 0
)

echo.
echo Lua chon khong hop le.
pause
exit /b 1
