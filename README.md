# F1 Teams & Drivers Manager

A course project for managing Formula 1 teams and their drivers. It uses a one-to-many domain model: a team has multiple drivers, and each driver belongs to a team.

## Features

- Browse, create, edit, view, and delete teams.
- Browse drivers, view them by team, create, edit, view, and delete them.
- Validate team membership when creating or editing a driver.
- Delete a team's drivers when that team is deleted. Teams and Drivers communicate over REST.
- Load example teams and drivers when the services start.
- Use an Angular single-page application served by NGINX, with a Spring Cloud Gateway as the API entry point.

## Architecture

| Component | Responsibility | Port |
| --- | --- | ---: |
| `frontend` | Angular application served by NGINX; proxies `/api` requests to the Gateway | 80 |
| `gateway-service` | Routes team and driver API requests to the backend services | 8080 |
| `teams-service` | Team REST API, validation, and JPA persistence | 8081 |
| `drivers-service` | Driver REST API, validation, and JPA persistence | 8082 |
| `teams-db` | MySQL database for Teams | internal 3306 |
| `drivers-db` | MySQL database for Drivers | internal 3306 |

The two Spring Boot services use separate MySQL databases with named Docker volumes. Hibernate updates the schema on startup with `spring.jpa.hibernate.ddl-auto=update`; this project does not use Flyway or Liquibase migrations.

The frontend calls the Gateway through `/api`. The Gateway routes `/api/teams/**` to Teams and driver paths to Drivers. The services use Docker Compose service names for internal communication.

### API examples

Requests can go through the Gateway at `http://localhost:8080`:

- `GET /api/teams` — list teams
- `POST /api/teams` — create a team
- `GET`, `PUT`, or `DELETE /api/teams/{id}` — read, update, or delete a team
- `GET /api/drivers` — list drivers
- `DELETE /api/drivers/{id}` — delete a driver
- `GET` or `POST /api/teams/{teamId}/drivers` — list or add drivers for a team
- `PUT /api/teams/{teamId}/drivers/{driverId}` — update a driver

Use `localhost` when calling the Gateway directly. Its current route rules match the `Host` value `localhost:8080`.

## Build and run the complete project

### Requirements

- JDK 21 and Maven
- Node.js 22 and npm
- Docker Desktop with the Docker Compose plugin, using Linux containers

The Dockerfiles copy prebuilt application artifacts. Build the three Spring Boot JARs and the Angular files before starting Compose.

From the repository root, run:

```powershell
mvn package

cd F1-Manager-frontend
npm ci
npm run build
cd ..

docker compose up --build -d
```

`mvn package` builds the Teams, Drivers, and Gateway JARs into each module's `target` directory. The Angular build creates files under `F1-Manager-frontend/dist/f1-manager-frontend/browser`, which the frontend Dockerfile copies into NGINX.

Check container status and follow logs with:

```powershell
docker compose ps
docker compose logs -f
```

Open the application and APIs here:

- Frontend: <http://localhost/>
- Gateway team API: <http://localhost:8080/api/teams>
- Gateway driver API: <http://localhost:8080/api/drivers>
- Teams service directly: <http://localhost:8081/api/teams>
- Drivers service directly: <http://localhost:8082/api/drivers>

Stop the containers with `docker compose down`. The named database volumes remain, so stored data is kept between starts.

### Frontend-to-Gateway Host setting

Compose points NGINX to `http://gateway-service:8080`. NGINX normally sends that upstream name in the `Host` header, while the Gateway currently matches `localhost:8080`. Align those values for frontend API requests to route successfully: for example, configure NGINX to send `Host: localhost:8080`, or change the Gateway host predicate to accept the upstream host. Direct requests to the Gateway should use `localhost:8080`, not `127.0.0.1:8080`.

## Course scope and current limits

The project implements the F1 version of the course's category-and-elements model and includes the Spring Data, REST, microservice, Angular, and Docker Compose parts. The current Compose setup has one Teams service and one Drivers service. It does not include the Laboratory 7 Eureka discovery service, service load balancing, a centralized Spring Cloud Config service, two Drivers instances, or database migration tooling.

Example data is inserted during service startup only when the corresponding team name or driver race number is not already present. Existing records remain in the persistent Docker volumes without being seeded again.
