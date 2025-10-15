## Authify – React + Spring Boot (JWT Auth) Monorepo

A full‑stack authentication starter with a React (Vite) client and a Spring Boot 3 backend. It includes JWT-based auth, registration/login, profile management, and email delivery.

### Project Structure

```
reactnspring/
  authify/                # Spring Boot backend (Java 21, Maven)
    src/main/java/...     # Controllers, services, entities, security, filters
    src/main/resources/   # application.properties
    pom.xml               # Maven config
  client/                 # React frontend (Vite)
    src/                  # Pages, components, context, assets
    package.json          # npm scripts and deps
```

## Prerequisites

- Node.js 18+ and npm
- Java 21 (JDK)
- Maven 3.9+
- MySQL 8+ (or compatible)

## Quick Start

### 1) Backend (Spring Boot)

From `authify`:

```bash
mvn spring-boot:run
```

Backend defaults:

- Base URL: `http://localhost:8080/api/v1.0`
- DB: `jdbc:mysql://localhost:3306/authify_app`
- JWT secret and mail settings are configured in `authify/src/main/resources/application.properties`.

### 2) Frontend (React + Vite)

From `client`:

```bash
npm install
npm run dev
```

Frontend dev server: typically `http://localhost:5173`

`client/src/util/constants.js` points to the backend:

```js
export const AppConstants = {
  BACKEND_URL: "http://localhost:8080/api/v1.0",
};
```

Adjust if you change ports/paths.

## Configuration

### Backend application properties

Edit `authify/src/main/resources/application.properties` (use environment overrides for production):

- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`
- `spring.jpa.hibernate.ddl-auto` (e.g., `update`, `validate`)
- `server.servlet.context-path` (default `/api/v1.0`)
- `jwt.secret.key` (set a strong, private value in prod)
- `spring.mail.*` (SMTP host, port, username, password, TLS, from)

Environment override examples (PowerShell):

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:mysql://localhost:3306/authify_app"
$env:SPRING_DATASOURCE_USERNAME = "root"
$env:SPRING_DATASOURCE_PASSWORD = "<your-password>"
$env:JWT_SECRET_KEY = "<strong-secret>"
mvn -f authify\pom.xml spring-boot:run
```

### Frontend environment

For simple setups, editing `client/src/util/constants.js` is sufficient. For multiple environments, you can introduce Vite env files (`.env`, `.env.production`) and read `import.meta.env`.

## Common Scripts

### Backend

- Run dev: `mvn spring-boot:run`
- Build jar: `mvn clean package`

### Frontend

- Dev: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`

## API Overview (brief)

Base path: `http://localhost:8080/api/v1.0`

- Auth

  - `POST /auth/login` – authenticate and receive JWT
  - `POST /auth/register` – register a new user (if enabled)
  - `POST /auth/reset-password` – start password reset flow

- Profile
  - `GET /profile/me` – get current user profile (requires `Authorization: Bearer <token>`)
  - `PUT /profile/me` – update profile (requires JWT)

Example login (PowerShell curl):

```powershell
curl -Method POST \
     -uri http://localhost:8080/api/v1.0/auth/login \
     -Headers @{ 'Content-Type' = 'application/json' } \
     -Body '{"email":"user@example.com","password":"password"}'
```

Use the returned token in the `Authorization` header for protected endpoints.

## Development Notes

- CORS: The backend is designed to serve APIs; ensure CORS is configured if you change ports.
- DB migrations: The project uses JPA auto DDL for dev. For production, consider Flyway or Liquibase.
- Secrets: Do not commit real secrets. Prefer environment variables or a secrets manager.

## Troubleshooting

- Port conflicts: Change Vite port via `vite --port 5173` or backend server port via `server.port`.
- DB connection: Ensure MySQL is running and credentials match.
- 401/403 errors: Check `Authorization` header and token validity; verify backend `server.servlet.context-path` and frontend `BACKEND_URL` match.
