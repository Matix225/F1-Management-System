FROM ubuntu:latest
LABEL authors="Mateusz Fiedorczuk"

ENV SERVER_PORT=8080
ENV TEAMS_SERVICE_URL=http://localhost:8081
ENV DRIVERS_SERVICE_URL=http://localhost:8082

EXPOSE 8081
COPY out/artifacts/Gateway_microservice_jar/Gateway-microservice.jar /GatewayMicroservice/Gateway_microservice.jar
CMD ["java", "-jar", "/GatewayMicroservice/Gateway_microservice.jar"]