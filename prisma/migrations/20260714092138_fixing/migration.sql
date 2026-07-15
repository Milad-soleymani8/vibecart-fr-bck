/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `Testimonial` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `Testimonial` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Testimonial" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Testimonial_key_key" ON "Testimonial"("key");
