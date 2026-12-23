# F1 Manager — Frontend Angular (AUI Laboratory 5)

Aplikacja SPA napisana w **Angular** (z `AppRoutingModule`) współpracująca z mikroserwisami z projektu **AUI** poprzez **Spring Cloud Gateway** (`http://localhost:8080`).

## Uruchomienie aplikacji

1. Uruchom backend (`Teams-microservice` na porcie `8081`, `Drivers-microservice` na porcie `8082` oraz `F1-Manager Gateway` na porcie `8080`):
   ```bash
   docker compose up --build
   ```
2. W katalogu `f1-manager-frontend` zainstaluj zależności i uruchom serwer deweloperski Angular z konfiguracją proxy:
   ```bash
   npm install
   npm start
   ```
3. Otwórz w przeglądarce: `http://localhost:4200`

Plik `proxy.conf.json` przekierowuje wszystkie żądania `/api/**` na `http://localhost:8080`, eliminując problemy z CORS podczas pracy lokalnej.
