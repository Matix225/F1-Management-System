FROM nginx:latest
LABEL authors="Mateusz Fiedorczuk"

ENV SERVER_PORT=8080
ENV TEAMS_SERVICE_URL=http://localhost:8081
ENV DRIVERS_SERVICE_URL=http://localhost:8082


EXPOSE 8080
COPY out/artifacts/Gateway_jar/Gateway.jar /GatewayMicroservice/Gateway.jar
CMD ["java", "-jar", "/GatewayMicroservice/Gateway.jar"]