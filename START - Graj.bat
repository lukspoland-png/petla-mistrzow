@echo off
chcp 65001 >nul
title Petla Mistrzow
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "narzedzia\serwer.ps1"
if errorlevel 1 pause
