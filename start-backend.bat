@echo off
echo ================================
echo   Starting Weather App Backend
echo ================================
cd /d "e:\Weather app\backend"
E:\maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run "-Dmaven.repo.local=E:\.m2\repository"
pause
