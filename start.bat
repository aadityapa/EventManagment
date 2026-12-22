@echo off
title Nexyyra Website (local)
cd /d "%~dp0apps\web"

echo ============================================
echo  Nexyyra Events - local website
echo ============================================
echo.

if not exist "node_modules" (
    echo First run: installing packages. This can take a few minutes...
    call npm install --no-audit --no-fund
    if errorlevel 1 goto error
)

if not exist ".next\BUILD_ID" (
    echo Building the site. This takes a few minutes the first time...
    call npm run build
    if errorlevel 1 goto error
)

echo.
echo Starting the site at http://localhost:3000
echo Keep this window open. Close it (or press Ctrl+C) to stop the site.
echo.
start "" /b cmd /c "timeout /t 6 /nobreak >nul && start http://localhost:3000"
call npm start
goto end

:error
echo.
echo Something went wrong - read the messages above.
pause

:end
