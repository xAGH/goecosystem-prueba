# GoEcosystem — Gestión de pacientes

Sistema de gestión de pacientes y EPS. Backend en **Node.js + Fastify + Prisma (PostgreSQL)** y frontend en **Angular 22**.

## Stack

- **Backend:** Node.js 22, TypeScript, Fastify 5, Prisma 7 (adapter `pg`), PostgreSQL, JWT, Swagger/OpenAPI.
- **Frontend:** Angular 22 (standalone components, Signals), SCSS, ngx-toastr.
- **Infraestructura:** Docker Compose (PostgreSQL + backend + frontend detrás de Nginx).

## Levantar el proyecto con Docker (recomendado)

Requisitos: Docker y Docker Compose.

```bash
docker compose up --build
```

Esto levanta tres servicios:

| Servicio  | URL                              | Descripción                          |
| --------- | --------------------------------- | ------------------------------------- |
| frontend  | <http://localhost:8080>             | Aplicación Angular (Nginx)            |
| backend   | <http://localhost:3000/api>         | API REST                              |
| backend   | <http://localhost:3000/docs>        | Documentación Swagger/OpenAPI         |
| postgres  | localhost:5432                    | Base de datos (uso interno)           |

El backend, al iniciar, aplica automáticamente las migraciones de Prisma y carga los datos semilla (pacientes, EPS y usuarios de prueba) tomados de `backend/prisma/data.xlsx`. La carga es idempotente: reiniciar los contenedores no duplica datos.

Las imágenes se construyen con los nombres `xagh/goecosystem-test-backend` y `xagh/goecosystem-test-frontend` (ver `docker-compose.yml`).

### Credenciales de prueba

| Usuario         | Contraseña  | Rol       |
| ---------------- | ----------- | --------- |
| `admin.demo`      | `Demo2026*` | ADMIN     |
| `operador.demo`   | `Demo2026*` | OPERADOR  |

> Las variables `JWT_SECRET` y las credenciales de PostgreSQL definidas en `docker-compose.yml` son valores de demostración. Cámbialas antes de un despliegue real.

## Desarrollo local (sin Docker)

Requisitos: Node.js 22+, pnpm, PostgreSQL corriendo localmente.

### Backend

```bash
cd backend
cp .env.example .env        # completa DATABASE_URL y JWT_SECRET
pnpm install
pnpm db:migrate              # aplica las migraciones
pnpm db:seed                 # carga los datos de prueba
pnpm dev                     # http://localhost:3000
```

### Frontend

```bash
cd frontend
pnpm install
pnpm start                   # http://localhost:4200
```

El frontend usa un proxy de desarrollo (`proxy.conf.json`) que reenvía `/api` hacia `http://localhost:3000`, por lo que el backend debe estar corriendo.

## Variables de entorno (backend)

| Variable       | Requerida | Default   | Descripción                                  |
| -------------- | :-------: | --------- | --------------------------------------------- |
| `DATABASE_URL` |     Sí    | —         | Cadena de conexión a PostgreSQL               |
| `JWT_SECRET`   |     Sí    | —         | Secreto para firmar los JWT                   |
| `PORT`         |     No    | `3000`    | Puerto del servidor                           |
| `HOST`         |     No    | `0.0.0.0` | Host de escucha                               |
| `NODE_ENV`     |     No    | `development` | Modo de ejecución                        |
| `CORS_ORIGIN`  |     No    | `*`       | Origen permitido por CORS                     |

## API

Documentación interactiva disponible en `/docs` (Swagger UI) una vez el backend está corriendo. Endpoints principales:

- `POST /api/auth/login` — autenticación
- `GET/POST/PATCH/DELETE /api/patients` — CRUD de pacientes (requiere `Authorization: Bearer <token>`)
- `GET /api/eps` — catálogo de EPS (requiere autenticación)
- `GET /api/dashboard` — indicadores generales (requiere autenticación)
- `GET /api/health` — estado del servidor

Todas las respuestas siguen el formato `{ success: true, data }` o `{ success: false, error: { code, message } }`.
