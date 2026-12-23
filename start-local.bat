@echo off
chcp 65001 >nul
title 职业雷达 · 本地预览
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-local.ps1"
pause
