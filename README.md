# Sistema de Administración de Gimnasio — Deno + Fresh + PostgreSQL

Proyecto base para administrar un gimnasio usando Deno Fresh y PostgreSQL.

Características incluidas:
- Autenticación de administrador con bcrypt (hash seguro).
- Conexión con PostgreSQL (Pool).
- CRUD básico para miembros, membresías, clases y asistencias.
- Migraciones SQL iniciales y migración de índices.
- Script para crear usuario admin (seed).
- docker-compose para levantar Postgres localmente.
- Estructura lista para ampliar (roles, pagos, reportes, etc.)

Requisitos:
- Deno (recomendado >= 1.35)
- Docker (opcional, para postgres)
- Postgres (si no usas Docker)

Instalación rápida (local):
1. Copia `.env.example` a `.env` y ajusta DATABASE_URL y ADMIN_USERNAME/ADMIN_PASSWORD.
2. Levanta Postgres o usa docker-compose:
   docker-compose up -d
3. Ejecuta las migraciones:
   psql "$DATABASE_URL" -f ./sql/migrations/001_create_tables.sql
   psql "$DATABASE_URL" -f ./sql/migrations/002_indexes_and_constraints.sql
   (o dentro del contenedor: docker-compose exec db psql -U gym -d gym -f /data/001_create_tables.sql ...)
4. Crea el admin inicial:
   deno run -A seed/create_admin.ts
   (usa ADMIN_USERNAME y ADMIN_PASSWORD en .env, o pásalos por variables de entorno)
5. Inicia la app:
   deno task start
6. Abre: http://localhost:8000 y ve a /login

Rutas principales:
- GET /           -> Dashboard (requiere login)
- GET /login      -> Form de login
- POST /login     -> Iniciar sesión (username + password)
- GET /members    -> Listado y creación de miembros
- GET /memberships -> Listado y creación de membresías
- GET /classes    -> Listado y creación de clases
- GET /attendance -> Listado y creación de asistencias

Notas de seguridad y producción:
- Actualmente la sesión se guarda en memoria (no persistente). Para producción usar Redis o JWT/cookies firmadas.
- Usa HTTPS y marca cookies como Secure.
- Añade validaciones más robustas, sanitización y límites.
- Añade tests y CI.

¿Quieres que:
- Reemplace la sesión en memoria por Redis?
- Agregue API JSON (endpoints /api/...)?
- Añada edición/eliminación con confirmaciones?
- Integre Tailwind o diseño preconfigurado?