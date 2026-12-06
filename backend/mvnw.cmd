@echo off
setlocal

if exist "C:\Program Files\Java\jdk1.8.0_202" (
    set "JAVA_HOME=C:\Program Files\Java\jdk1.8.0_202"
)

set "MAVEN_VERSION=3.8.6"
set "MAVEN_DIR=%~dp0.maven"
set "MAVEN_HOME=%MAVEN_DIR%\apache-maven-%MAVEN_VERSION%"
set "MAVEN_CMD=%MAVEN_HOME%\bin\mvn.cmd"

if exist "%MAVEN_CMD%" (
    goto :run
)

echo ======================================================================
echo Maven Wrapper: Local Maven distribution not found.
echo Provisioning Maven %MAVEN_VERSION% automatically...
echo ======================================================================

if not exist "%MAVEN_DIR%" (
    mkdir "%MAVEN_DIR%"
)

echo Downloading Maven %MAVEN_VERSION% bin zip...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/%MAVEN_VERSION%/apache-maven-%MAVEN_VERSION%-bin.zip' -OutFile '%MAVEN_DIR%\maven.zip'"

if %ERRORLEVEL% neq 0 (
    echo Error: Failed to download Maven %MAVEN_VERSION%.
    exit /b %ERRORLEVEL%
)

echo Extracting Maven archive...
powershell -Command "Expand-Archive -Path '%MAVEN_DIR%\maven.zip' -DestinationPath '%MAVEN_DIR%'"

if %ERRORLEVEL% neq 0 (
    echo Error: Failed to extract Maven.
    exit /b %ERRORLEVEL%
)

echo Cleaning up archive...
del "%MAVEN_DIR%\maven.zip"

echo Maven provisioned successfully.
echo ======================================================================

:run
"%MAVEN_CMD%" %*
