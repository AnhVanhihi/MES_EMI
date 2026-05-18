# MES Runtime Query Platform — Phase 1

This repository contains the first runtime-query platform slice for replacing the legacy SQL runner, datasource query, and runtime table flow.

## Structure

```text
mes-platform/
├── backend-spring
├── frontend-react
└── database
```

## Phase 1 capabilities

- SQL editor with Monaco syntax highlighting.
- SQL parameter parser for Oracle named binds such as `:P_FACTORY` and `:P_VENDOR_ID`.
- SQL validation API: `POST /api/sql/validate`.
- Runtime query API: `POST /api/runtime/query`.
- Dynamic parameter form generated from detected parameters.
- Dynamic table generated from JSON query results.
- Oracle execution through Spring `NamedParameterJdbcTemplate`.
- React admin layout with sidebar, topbar, and routing.

## Backend

```bash
cd backend-spring
mvn spring-boot:run
```

Configure Oracle in `backend-spring/src/main/resources/application.yml`.

### Validate SQL

```bash
curl -X POST http://localhost:8080/api/sql/validate \
  -H 'Content-Type: application/json' \
  -d '{"sql":"SELECT * FROM MGCMLAGDAT WHERE FACTORY = :P_FACTORY AND KEY_1 = :P_VENDOR_ID"}'
```

### Execute runtime query

```bash
curl -X POST http://localhost:8080/api/runtime/query \
  -H 'Content-Type: application/json' \
  -d '{"sql":"SELECT * FROM MGCMLAGDAT WHERE FACTORY = :P_FACTORY","params":{"P_FACTORY":"F1"}}'
```

## Frontend

```bash
cd frontend-react
npm install
npm run dev
```

Open `http://localhost:5173`.

To point the frontend at another backend URL, set `VITE_API_BASE_URL`.

## Database

Run `database/schema.sql` in the Oracle schema configured for the backend datasource.
