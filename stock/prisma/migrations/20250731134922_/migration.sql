/*
  Warnings:

  - You are about to alter the column `quantity` on the `stocks` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,0)` to `Integer`.

*/
-- AlterTable
ALTER TABLE "public"."stocks" ALTER COLUMN "quantity" SET DATA TYPE INTEGER,
ALTER COLUMN "code" SET DATA TYPE INTEGER;
