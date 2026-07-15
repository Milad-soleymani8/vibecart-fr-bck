/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `BlogImage` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `BlogImage` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BlogImage" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BlogImage_key_key" ON "BlogImage"("key");
