@echo off
setlocal
 title AutoFlow - Tomcat Server

if not defined JAVA_HOME (
    echo Configure JAVA_HOME para um JDK 25 antes de iniciar.
    set /p JAVA_HOME=Caminho do JDK 25: 
)
if not defined TOMCAT_HOME (
    set /p TOMCAT_HOME=Caminho da pasta do Tomcat 11: 
)
if not defined DB_URL set "DB_URL=jdbc:postgresql://localhost:5432/AutoFlowBD"
if not defined DB_USER set /p DB_USER=Usuario do PostgreSQL: 
if not defined DB_PASSWORD set /p DB_PASSWORD=Senha do PostgreSQL: 

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo JAVA_HOME invalido.
    pause
    exit /b 1
)
if not exist "%TOMCAT_HOME%\bin\catalina.bat" (
    echo TOMCAT_HOME invalido.
    pause
    exit /b 1
)

set "PATH=%JAVA_HOME%\bin;%PATH%"
echo =====================================
echo       AUTOFLOW - INICIANDO
 echo =====================================
cd /d "%TOMCAT_HOME%\bin"
call catalina.bat run
pause
