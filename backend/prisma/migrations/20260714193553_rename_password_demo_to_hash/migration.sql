/*
  Warnings:

  - You are about to drop the column `password_demo` on the `usuarios` table. All the data in the column will be lost.
  - Added the required column `password_hash` to the `usuarios` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "usuarios" DROP COLUMN "password_demo",
ADD COLUMN     "password_hash" VARCHAR(100) NOT NULL;
