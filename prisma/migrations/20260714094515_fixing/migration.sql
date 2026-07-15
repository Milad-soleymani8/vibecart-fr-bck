/*
  Warnings:

  - A unique constraint covering the columns `[productId,question]` on the table `ProductFaq` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ProductFaq_productId_question_key" ON "ProductFaq"("productId", "question");
