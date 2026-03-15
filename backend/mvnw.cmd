@echo off
setlocal
set "DIRNAME=%~dp0"
set "APP_HOME=%DIRNAME%"
set "CLASSPATH=%APP_HOME%.mvn\wrapper\maven-wrapper.jar"
java -classpath "%CLASSPATH%" "-Dmaven.multiModuleProjectDirectory=%APP_HOME%." org.apache.maven.wrapper.MavenWrapperMain %*
