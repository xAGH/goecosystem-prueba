#!/bin/sh
set -e

echo "Esperando la base de datos y aplicando migraciones..."
attempt=0
until pnpm exec prisma migrate deploy; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge 15 ]; then
    echo "No se pudo conectar a la base de datos tras varios intentos." >&2
    exit 1
  fi
  echo "Base de datos no disponible aún, reintentando en 2s... ($attempt/15)"
  sleep 2
done

echo "Cargando datos semilla..."
pnpm db:seed

echo "Iniciando servidor..."
exec pnpm exec tsx src/server.ts
