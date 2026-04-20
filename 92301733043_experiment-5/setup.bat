@echo off
REM Full-Stack App Setup Script for Windows

echo.
echo 🚀 Full-Stack Web Application Setup
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 14+ first.
    exit /b 1
)

echo ✅ Node.js version: 
node --version
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed.
    exit /b 1
)

echo ✅ npm version: 
npm --version
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    exit /b 1
)

echo ✅ Dependencies installed
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo ✅ Created .env ^(please update with your values^)
) else (
    echo ✅ .env file already exists
)

echo.
echo 🎉 Setup Complete!
echo.
echo Next steps:
echo 1. Update .env file with your MongoDB URI and settings
echo 2. Run: npm run seed    ^(to seed sample data^)
echo 3. Run: npm run dev     ^(to start development server^)
echo.
echo Server will run at: http://localhost:3000
echo.
pause
