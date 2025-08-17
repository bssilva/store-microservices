/*
  Warnings:

  - You are about to alter the column `value` on the `stocks` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(10,2)`.
  - You are about to alter the column `quantity` on the `stocks` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(10,0)`.

*/
-- AlterTable
ALTER TABLE "public"."stocks" ALTER COLUMN "value" SET DATA TYPE DECIMAL(10,2),
ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(10,0);
