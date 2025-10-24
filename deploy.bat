@echo off
REM Samad Ali Portfolio Deployment Script for Windows
echo 🚀 Deploying Samad Ali's Portfolio...

REM Build the project
echo 📦 Building project...
npm run build

if %errorlevel% equ 0 (
    echo ✅ Build successful!

    REM Deploy to Vercel (recommended for Next.js)
    echo 🌐 Deploying to Vercel...
    echo Make sure you have Vercel CLI installed:
    echo npm i -g vercel
    echo.
    echo Then run:
    echo vercel --prod
    echo.
    echo Or deploy manually:
    echo 1. Push to GitHub
    echo 2. Connect repository to Vercel
    echo 3. Deploy with one click

    echo.
    echo 🎉 Deployment ready!
    echo Your portfolio will be live at: https://your-portfolio.vercel.app

) else (
    echo ❌ Build failed. Please check for errors.
    pause
    exit /b 1
)

pause
