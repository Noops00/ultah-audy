@echo off
cd /d "%~dp0"
echo ====================================================
echo  Membagikan Web Ulang Tahun ke Device Lain (1 Wi-Fi)
echo ====================================================
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do (
    echo Buka di HP / device lain: http://%%b:8080
  )
)
echo.
echo Pastikan HP terhubung ke Wi-Fi yang sama.
echo Tekan Ctrl+C untuk berhenti.
echo.
python -m http.server 8080 --bind 0.0.0.0
