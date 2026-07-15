/*
  Warnings:

  - You are about to drop the column `description` on the `Brand` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `Brand` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Brand" DROP COLUMN "description",
DROP COLUMN "isActive",
ADD COLUMN     "isFeatured" BOOLEAN NOT NULL DEFAULT false;
