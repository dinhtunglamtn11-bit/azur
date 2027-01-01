@echo off
rem Chay may chu nho roi mo game trong trinh duyet
start "InkSoul server" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0..\serve.ps1"
timeout /t 2 >nul
start "" http://localhost:8123/muc-anh/index.html
