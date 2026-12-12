FROM eclipse-temurin:21.0.8_9-jre
LABEL author="Mateusz Fiedorczuk"

ENV VERSION="1.0.0"

ENV SERVER_PORT=8081
ENV SPRING_H2_CONSOLE_enabled=true

ENV SPRING_PROFILES_ACTIVE=docker
ENV SPRING_DATASOURCE_URL=jdbc:h2:mem:f1-manager-drivers
ENV SPRING_DATASOURCE_DRIVER_CLASS_NAME=org.h2.Driver
ENV SPRING_DATASOURCE_USERNAME=admin
ENV SPRING_DATASOURCE_PASSWORD=12345
ENV DRIVERS_SERVICE_URL=http://localhost:8082

EXPOSE 8081
COPY target/teams-microservice-${VERSION}.jar /teamsMicroservice/teams_microservice.jar
CMD ["java", "-jar", "/teamsMicroservice/teams_microservice.jar"]