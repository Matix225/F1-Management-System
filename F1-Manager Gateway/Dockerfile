FROM eclipse-temurin:21.0.8_9-jre
LABEL authors="Mateusz Fiedorczuk"

ENV VERSION="1.0.0"
ENV SERVER_PORT=8080
ENV TEAMS_SERVICE_URL=http://localhost:8081
ENV DRIVERS_SERVICE_URL=http://localhost:8082
ENV GATEWAY_HOST=http://localhost:8080

EXPOSE 8080
COPY target/Gateway-${VERSION}.jar /GatewayMicroservice/Gateway.jar
CMD ["java", "-jar", "/GatewayMicroservice/Gateway.jar"]