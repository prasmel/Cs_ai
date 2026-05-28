@echo off
REM CS AI Bot Setup Script for Windows

echo.
echo Checking Node.js installation...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed
    exit /b 1
)

echo Node.js is installed

REM Setup Backend
echo.
echo Setting up Backend...
cd backend
call npm install
copy .env.example .env

echo.
echo WARNING: Please edit backend\.env and add your GEMINI_API_KEY
echo Get API Key from: https://makersuite.google.com/app/apikey

cd ..

REM Setup Frontend
echo.
echo Setting up Frontend...
cd frontend
call npm install
copy .env.example .env.local

cd ..

echo.
echo Setup completed successfully!
echo.
echo Next steps:
echo 1. Edit backend\.env and add GEMINI_API_KEY
echo 2. Terminal 1: cd backend ^&^& npm run dev
echo 3. Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
