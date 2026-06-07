@echo off
cls
echo.
echo ========================================
echo Investment Advisory Platform - Auto Setup
echo ========================================
echo.

REM Check if Node.js is installed
echo [*] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo [!] Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%
echo.

REM Check if npm is installed
echo [*] Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo [!] npm is not installed.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm found: %NPM_VERSION%
echo.

REM Create .env file
echo [*] Creating .env file...
if not exist .env (
    copy .env.example .env
    echo [OK] .env file created
) else (
    echo [!] .env file already exists
)
echo.

REM Backend Setup
echo [*] Setting up Backend...
cd backend
echo [*] Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo [!] Backend installation failed
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed
echo.

echo [*] Building backend...
call npm run build
if errorlevel 1 (
    echo [!] Backend build failed
    pause
    exit /b 1
)
echo [OK] Backend built successfully
echo.

cd ..

REM Frontend Setup
echo [*] Setting up Frontend...
cd frontend
echo [*] Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo [!] Frontend installation failed
    pause
    exit /b 1
)
echo [OK] Frontend dependencies installed
echo.

echo [*] Building frontend...
call npm run build
if errorlevel 1 (
    echo [!] Frontend build failed
    pause
    exit /b 1
)
echo [OK] Frontend built successfully
echo.

cd ..

REM Summary
cls
echo.
echo ========================================
echo [OK] Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo.
echo 1. Edit .env file with your settings:
echo    - Stripe keys
echo    - Database URL
echo    - JWT Secret
echo.
echo 2. Start the application:
echo    docker-compose up
echo.
echo 3. Or run manually:
echo    Terminal 1: cd backend ^&^& npm run dev
echo    Terminal 2: cd frontend ^&^& npm run dev
echo.
echo 4. Access the app:
echo    - Frontend: http://localhost:3000
echo    - Backend: http://localhost:5000
echo.
pause