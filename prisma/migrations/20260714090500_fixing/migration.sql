/*
  Warnings:

  - You are about to drop the column `image` on the `HeroBanner` table. All the data in the column will be lost.
  - Added the required column `desktopImage` to the `HeroBanner` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mobileImage` to the `HeroBanner` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "HeroBanner" DROP COLUMN "image",
ADD COLUMN     "desktopImage" TEXT NOT NULL,
ADD COLUMN     "mobileImage" TEXT NOT NULL;
