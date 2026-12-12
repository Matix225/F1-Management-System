FROM eclipse-temurin:21.0.8_9-jre
LABEL author="Mateusz Fiedorczuk"

ENV SERVER_PORT=8082
ENV SPRING_H2_CONSOLE_enabled=true

ENV SPRING_DATASOURCE_URL=jdbc:h2:mem:f1-manager-drivers
ENV SPRING_DATASOURCE_DRIVER_CLASS_NAME=org.h2.Driver
ENV SPRING_DATASOURCE_USERNAME=admin
ENV SPRING_DATASOURCE_PASSWORD=12345
ENV TEAMS_SERVICE_URL=http://localhost:8081

EXPOSE 8082
COPY out/artifacts/drivers_microservice_jar/drivers-microservice.jar /driversMicroservice/drivers_microservice.jar
CMD ["java", "-jar", "/driversMicroservice/drivers_microservice.jar"]