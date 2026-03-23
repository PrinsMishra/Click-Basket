@echo off
echo Starting all Foodies Microservices...

start "Eureka Server (8761)" cmd /c "cd eureka-server && title Eureka Server && mvn clean spring-boot:run"
timeout /t 5 >nul

start "API Gateway (8080)" cmd /c "cd api-gateway && title API Gateway && mvn clean spring-boot:run"
timeout /t 5 >nul

start "Auth Service (8081)" cmd /c "cd auth-service && title Auth Service && mvn clean spring-boot:run"
start "Restaurant Service (8082)" cmd /c "cd restaurant-service && title Restaurant Service && mvn clean spring-boot:run"
start "Order Service (8083)" cmd /c "cd order-service && title Order Service && mvn clean spring-boot:run"
start "Food Service (8084)" cmd /c "cd food-service && title Food Service && mvn clean spring-boot:run"

echo All background services are starting in new windows!
