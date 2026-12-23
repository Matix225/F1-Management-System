FROM nginx:1.23.3
LABEL org.opencontainers.image.authors="Mateusz Fiedorczuk"

ENV VERSION="2.0.0-SNAPSHOT"

ENV API_URL=http://localhost:8080/api

EXPOSE 80

ADD dist/f1-manager-frontend/browser /usr/share/nginx/html/
ADD docker/etc/nginx/templates/ /etc/nginx/templates/