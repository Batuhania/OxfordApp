@echo off
chcp 65001 >nul
title Oxford Mastery v14.2
color 0A

echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   📚 Oxford Vocabulary Mastery v14.2     ║
echo  ║   YOKDİL Hazırlık Platformu              ║
echo  ╚══════════════════════════════════════════╝
echo.

:: Portu kontrol et
set PORT=8080
netstat -an | findstr ":%PORT% " | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
    set PORT=8081
    netstat -an | findstr ":%PORT% " | findstr "LISTENING" >nul 2>&1
    if %errorlevel%==0 (
        set PORT=8082
    )
)

echo  ═════════════════════════════════════════
echo.
echo   Hangi tarayıcıda açmak istiyorsunuz?
echo.
echo   [1] Chrome
echo   [2] Firefox
echo   [3] Edge
echo   [4] Varsayılan tarayıcı
echo   [5] Tarayıcı açma (sadece sunucu)
echo.
echo  ═════════════════════════════════════════
echo.

set /p BROWSER_CHOICE="  Seçiminiz (1-5): "

:: URL oluştur
set URL=http://localhost:%PORT%

:: Tarayıcıyı belirle
if "%BROWSER_CHOICE%"=="1" (
    set BROWSER_CMD=start "" "chrome" "%URL%"
    set BROWSER_NAME=Google Chrome
) else if "%BROWSER_CHOICE%"=="2" (
    set BROWSER_CMD=start "" "firefox" "%URL%"
    set BROWSER_NAME=Mozilla Firefox
) else if "%BROWSER_CHOICE%"=="3" (
    set BROWSER_CMD=start "" "msedge" "%URL%"
    set BROWSER_NAME=Microsoft Edge
) else if "%BROWSER_CHOICE%"=="4" (
    set BROWSER_CMD=start "" "%URL%"
    set BROWSER_NAME=Varsayilan tarayici
) else if "%BROWSER_CHOICE%"=="5" (
    set BROWSER_CMD=
    set BROWSER_NAME=Tarayici acilmayacak
) else (
    set BROWSER_CMD=start "" "%URL%"
    set BROWSER_NAME=Varsayilan tarayici
)

echo.
echo  🌐 Sunucu: %URL%
echo  🖥️  Tarayıcı: %BROWSER_NAME%
echo.
echo  ✅ Sunucu başlatılıyor...
echo  ❌ Kapatmak icin bu pencereyi kapatin veya CTRL+C basin.
echo.
echo  ═════════════════════════════════════════
echo.

:: Tarayıcıyı 2 saniye sonra aç
if not "%BROWSER_CMD%"=="" (
    start "" cmd /c "timeout /t 2 /nobreak >nul && %BROWSER_CMD%"
)

:: Python sunucusunu başlat
cd /d "%~dp0"
python -m http.server %PORT% 2>nul
if %errorlevel% neq 0 (
    echo.
    echo  ⚠️  Python bulunamadı!
    echo.
    echo  Lütfen Python yükleyin:
    echo  https://www.python.org/downloads/
    echo.
    echo  Veya Microsoft Store'dan "Python 3" arayıp yükleyin.
    echo.
    pause
)
