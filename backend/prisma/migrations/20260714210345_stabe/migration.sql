-- AlterTable
ALTER TABLE "pacientes" ALTER COLUMN "fecha_creacion" SET DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "fecha_actualizacion" DROP NOT NULL;
