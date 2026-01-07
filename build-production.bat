@echo off
REM Production Build Script for Windows
REM This script builds both frontend and prepares everything for deployment

echo 🚀 Starting Production Build Process...
echo.

REM Check if .env files exist
echo 📋 Checking environment files...

if not exist "server\.env" (
    echo ⚠️  Warning: server\.env not found
    echo    Creating from env.example...
    if exist "server\env.example" (
        copy server\env.example server\.env
        echo    Please update server\.env with production values!
    ) else (
        echo    Error: server\env.example not found
    )
) else (
    echo ✅ server\.env exists
)

if not exist "client\.env" (
    echo ⚠️  Warning: client\.env not found
    echo    Creating from env.example...
    if exist "client\env.example" (
        copy client\env.example client\.env
        echo    Please update client\.env with production API URL!
    ) else (
        echo    Error: client\env.example not found
    )
) else (
    echo ✅ client\.env exists
)

echo.
echo 📦 Installing dependencies...

REM Install server dependencies
echo    Installing server dependencies...
cd server
if not exist "node_modules" (
    call npm install
) else (
    echo    Server node_modules already exists
)
cd ..

REM Install client dependencies
echo    Installing client dependencies...
cd client
if not exist "node_modules" (
    call npm install
) else (
    echo    Client node_modules already exists
)

echo.
echo 🏗️  Building frontend for production...
call npm run build

if %ERRORLEVEL% EQU 0 (
    echo ✅ Frontend build successful!
    echo    Build output: client\build\
) else (
    echo ❌ Frontend build failed!
    exit /b 1
)

cd ..

echo.
echo ✅ Production build complete!
echo.
echo 📁 Files ready for deployment:
echo    - Frontend: client\build\
echo    - Backend: server\
echo.
echo 📝 Next steps:
echo    1. Review PRE_DEPLOYMENT_CHECKLIST.md
echo    2. Update .env files with production values
echo    3. Follow PRODUCTION_DEPLOYMENT.md for deployment
echo.

pause

