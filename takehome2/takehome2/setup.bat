@echo off
REM Quick Start Script for Library Management System

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║  Library Management System - Quick Start                  ║
echo ║  (Windows Batch Script)                                   ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

echo.
echo [1/3] Installing Backend Dependencies...
echo.
cd backend
call npm install
if errorlevel 1 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo [2/3] Installing Frontend Dependencies...
echo.
cd ..\frontend
call npm install
if errorlevel 1 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ═══════════════════════════════════════════════════════════
echo Installation Complete!
echo ═══════════════════════════════════════════════════════════
echo.
echo To start the application:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo ═══════════════════════════════════════════════════════════
echo.
pause
