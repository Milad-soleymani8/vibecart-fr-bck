/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `SpecialCombo` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `SpecialCombo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "SpecialCombo" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "SpecialCombo_key_key" ON "SpecialCombo"("key");
