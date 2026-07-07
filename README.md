# Lifely

Two independent modules:

- **`backend/`** — Spring Boot API (Java 21)
- **`frontend/`** — Next.js web app (React 19)

## Backend

Requires Java 21 and PostgreSQL running locally.

Create the database (first time only):

```bash
createdb lifely
```

Run it:

```bash
cd backend
./mvnw spring-boot:run
```

Other useful commands:

```bash
./mvnw clean package   # build the jar
./mvnw test             # run tests
```

Runs at **http://localhost:8080**.

## Frontend

Requires Node.js and npm.

```bash
cd frontend
npm install
npm run dev
```

Other useful commands:

```bash
npm run build   # production build
npm run start   # run production build
npm run lint     # lint
```

Runs at **http://localhost:3000**.

## Running both

1. Make sure PostgreSQL is running and the `lifely` database exists.
2. Terminal 1: `cd backend && ./mvnw spring-boot:run`
3. Terminal 2: `cd frontend && npm run dev`
