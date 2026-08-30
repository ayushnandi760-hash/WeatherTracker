@echo off
echo ===========================================
echo   Starting Weather App (Backend + Frontend)
echo ===========================================

echo Starting Backend...
start "Weather App - Backend" cmd /k "cd /d e:\Weather app && start-backend.bat"

echo Starting Frontend...
start "Weather App - Frontend" cmd /k "cd /d e:\Weather app && start-frontend.bat"

echo.
echo Both servers have been launched in separate windows!
echo Backend:  http://localhost:8080 (Swagger: http://localhost:8080/swagger-ui.html)
echo Frontend: http://localhost:5173
echo.
pause
