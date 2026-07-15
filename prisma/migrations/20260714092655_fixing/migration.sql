/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `CrazyDeal` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `CrazyDeal` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CrazyDeal" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "CrazyDeal_key_key" ON "CrazyDeal"("key");
