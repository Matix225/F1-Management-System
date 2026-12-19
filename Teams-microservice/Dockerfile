FROM eclipse-temurin:21.0.8_9-jre
LABEL author="Mateusz Fiedorczuk"

ENV VERSION="1.0.0"

ENV SPRING_DATASOURCE_URL=jdbc:mysql://teams-db:3306/teams
ENV SPRING_DATASOURCE_USERNAME=admin
ENV SPRING_DATASOURCE_PASSWORD=12345
ENV DRIVERS_SERVICE_URL=http://localhost:8082
ENV SERVER_PORT=8081

EXPOSE 8081
COPY target/teams-microservice-${VERSION}.jar /teamsMicroservice/teams_microservice.jar
CMD ["java", "-jar", "/teamsMicroservice/teams_microservice.jar"]