/*
  Warnings:

  - You are about to drop the column `mediumImg` on the `Image` table. All the data in the column will be lost.
  - You are about to drop the column `smallImg` on the `Image` table. All the data in the column will be lost.
  - Added the required column `url` to the `Image` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Image" DROP COLUMN "mediumImg",
DROP COLUMN "smallImg",
ADD COLUMN     "url" TEXT NOT NULL;
