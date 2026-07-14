-- CreateEnum
CREATE TYPE "TipoDocumento" AS ENUM ('CC', 'TI', 'CE', 'PA');

-- CreateEnum
CREATE TYPE "Genero" AS ENUM ('MASCULINO', 'FEMENINO', 'OTRO', 'PREFIERE_NO_INFORMAR');

-- CreateEnum
CREATE TYPE "Prioridad" AS ENUM ('ALTA', 'MEDIA', 'BAJA');

-- CreateEnum
CREATE TYPE "EstadoPaciente" AS ENUM ('PENDIENTE', 'EN_ATENCION', 'ATENDIDO');

-- CreateEnum
CREATE TYPE "RolUsuario" AS ENUM ('ADMIN', 'OPERADOR');

-- CreateTable
CREATE TABLE "eps" (
    "codigo" VARCHAR(10) NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,

    CONSTRAINT "eps_pkey" PRIMARY KEY ("codigo")
);

-- CreateTable
CREATE TABLE "pacientes" (
    "id" SERIAL NOT NULL,
    "tipo_documento" "TipoDocumento" NOT NULL,
    "documento" VARCHAR(20) NOT NULL,
    "nombre_completo" VARCHAR(150) NOT NULL,
    "fecha_nacimiento" DATE NOT NULL,
    "genero" "Genero" NOT NULL,
    "telefono" VARCHAR(20) NOT NULL,
    "correo" VARCHAR(150),
    "eps_codigo" VARCHAR(10) NOT NULL,
    "ciudad" VARCHAR(80),
    "prioridad" "Prioridad" NOT NULL,
    "estado" "EstadoPaciente" NOT NULL,
    "fecha_creacion" TIMESTAMPTZ NOT NULL,
    "fecha_actualizacion" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "pacientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "usuario" VARCHAR(50) NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "rol" "RolUsuario" NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "password_demo" VARCHAR(100) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pacientes_documento_key" ON "pacientes"("documento");

-- CreateIndex
CREATE UNIQUE INDEX "pacientes_tipo_documento_documento_key" ON "pacientes"("tipo_documento", "documento");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_usuario_key" ON "usuarios"("usuario");

-- AddForeignKey
ALTER TABLE "pacientes" ADD CONSTRAINT "pacientes_eps_codigo_fkey" FOREIGN KEY ("eps_codigo") REFERENCES "eps"("codigo") ON DELETE RESTRICT ON UPDATE CASCADE;
