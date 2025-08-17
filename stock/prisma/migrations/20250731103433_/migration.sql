/*
  Warnings:

  - A unique constraint covering the columns `[code]` on the table `stocks` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `stocks` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."stocks" ADD COLUMN     "code" DECIMAL(5,0) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "stocks_code_key" ON "public"."stocks"("code");
