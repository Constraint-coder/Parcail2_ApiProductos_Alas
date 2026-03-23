/*
  Warnings:

  - You are about to drop the column `cantidadUnidades` on the `lote` table. All the data in the column will be lost.
  - Added the required column `loteId` to the `DetalleVenta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cantidadDisponible` to the `Lote` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cantidadInicial` to the `Lote` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `detalleventa` ADD COLUMN `loteId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `lote` DROP COLUMN `cantidadUnidades`,
    ADD COLUMN `cantidadDisponible` INTEGER NOT NULL,
    ADD COLUMN `cantidadInicial` INTEGER NOT NULL;

-- CreateTable
CREATE TABLE `CodigoBarra` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigoBarra` VARCHAR(191) NOT NULL,
    `productoId` INTEGER NOT NULL,

    UNIQUE INDEX `CodigoBarra_codigoBarra_key`(`codigoBarra`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `CodigoBarra` ADD CONSTRAINT `CodigoBarra_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `Producto`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DetalleVenta` ADD CONSTRAINT `DetalleVenta_loteId_fkey` FOREIGN KEY (`loteId`) REFERENCES `Lote`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
