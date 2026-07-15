/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `HeroBanner` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `HeroBanner` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "HeroBanner" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "HeroBanner_key_key" ON "HeroBanner"("key");
