-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "displayDiscountPercent" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "displayOriginalPrice" DOUBLE PRECISION,
ADD COLUMN     "displayPrice" DOUBLE PRECISION;
