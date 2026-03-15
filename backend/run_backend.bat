@echo off
echo Starting Library Management System Backend...
java "-Dmaven.multiModuleProjectDirectory=." -cp .mvn/wrapper/maven-wrapper.jar org.apache.maven.wrapper.MavenWrapperMain spring-boot:run
pause
