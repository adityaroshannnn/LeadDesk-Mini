@REM Maven Wrapper startup batch script
@REM See https://maven.apache.org/wrapper/

@IF "%__MVNW_ARG0__%"=="" SET __MVNW_ARG0__=%~dpnx0
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_PSMODULEPATH_SAVE__=%PSModulePath%
@SET PSModulePath=

@FOR /F "usebackq tokens=1* delims==" %%A IN ("%~dp0.mvn\wrapper\maven-wrapper.properties") DO @(
    IF "%%A"=="distributionUrl" SET MVNW_DIST_URL=%%B
    IF "%%A"=="wrapperUrl" SET MVNW_WRAPPER_URL=%%B
)

@SET PSModulePath=%__MVNW_PSMODULEPATH_SAVE__%

@SET WRAPPER_JAR="%~dp0.mvn\wrapper\maven-wrapper.jar"

@REM Download maven-wrapper.jar if not present
@IF NOT EXIST %WRAPPER_JAR% (
    powershell -Command "Invoke-WebRequest -Uri '%MVNW_WRAPPER_URL%' -OutFile %WRAPPER_JAR%"
)

@REM Find java.exe
@IF NOT "%JAVA_HOME%"=="" IF EXIST "%JAVA_HOME%\bin\java.exe" (
    SET JAVA_CMD="%JAVA_HOME%\bin\java.exe"
) ELSE (
    SET JAVA_CMD=java
)

%JAVA_CMD% %MAVEN_OPTS% -Dmaven.multiModuleProjectDirectory="%~dp0." -classpath %WRAPPER_JAR% org.apache.maven.wrapper.MavenWrapperMain %*
@IF ERRORLEVEL 1 GOTO error
GOTO end

:error
SET ERROR_CODE=1

:end
@ENDLOCAL & SET ERROR_CODE=%ERROR_CODE%
EXIT /B %ERROR_CODE%
