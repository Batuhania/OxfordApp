@echo off
chcp 65001 >nul
title 📚 Oxford Vocabulary Mastery
color 0A

echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   📚 Oxford Vocabulary Mastery v14.2     ║
echo  ║                                          ║
echo  ║   Uygulama başlatılıyor...               ║
echo  ╚══════════════════════════════════════════╝
echo.

:: Portu kontrol et ve uygun olanı bul
set PORT=8080
netstat -an | findstr ":%PORT% " | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
    set PORT=8081
    netstat -an | findstr ":%PORT% " | findstr "LISTENING" >nul 2>&1
    if %errorlevel%==0 (
        set PORT=8082
    )
)

echo  🌐 Sunucu http://localhost:%PORT% adresinde başlatılıyor...
echo.
echo  ✅ Tarayıcı otomatik açılacak.
echo  ❌ Kapatmak için bu pencereyi kapatın veya CTRL+C basın.
echo.
echo  ════════════════════════════════════════════
echo.

:: Tarayıcıyı 2 saniye sonra aç
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:%PORT%"

:: Python sunucusunu başlat
cd /d "%~dp0"
python -m http.server %PORT% 2>nul
if %errorlevel% neq 0 (
    echo.
    echo  ⚠️  Python bulunamadı!
    echo.
    echo  Lütfen Python yükleyin:
    echo  👉 https://www.python.org/downloads/
    echo.
    echo  Veya Microsoft Store'dan "Python 3" arayıp yükleyin.
    echo.
    pause
)
