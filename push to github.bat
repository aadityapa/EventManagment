@echo off
title Push to GitHub
cd /d "%~dp0"

echo ============================================
echo  Nexyyra Events - push everything to GitHub
echo ============================================
echo.

echo Collecting all changes...
git add -A
if errorlevel 1 goto error

git diff --cached --quiet
if errorlevel 1 (
    echo Saving changes as a new commit...
    git commit -m "Website update - %date% %time%"
    if errorlevel 1 goto error
) else (
    echo No new changes found. Pushing anything not yet on GitHub...
)

echo.
echo Pushing to GitHub...
git push origin master
if errorlevel 1 goto error

echo.
echo ============================================
echo  Done! Everything is now on GitHub.
echo ============================================
echo.
pause
exit /b 0

:error
echo.
echo Something went wrong - read the messages above.
echo Nothing may have been pushed. Try again, or ask Claude for help.
pause
exit /b 1
