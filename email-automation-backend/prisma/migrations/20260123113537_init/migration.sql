/*
  Warnings:

  - You are about to drop the column `clickedAt` on the `Email` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Email" DROP COLUMN "clickedAt",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'PENDING';
