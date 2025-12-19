/*
  Warnings:

  - You are about to drop the column `wishListId` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `WishList` table. All the data in the column will be lost.
  - You are about to drop the `_UserToWishList` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId]` on the table `WishList` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `WishList` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Product" DROP CONSTRAINT "Product_wishListId_fkey";

-- DropForeignKey
ALTER TABLE "_UserToWishList" DROP CONSTRAINT "_UserToWishList_A_fkey";

-- DropForeignKey
ALTER TABLE "_UserToWishList" DROP CONSTRAINT "_UserToWishList_B_fkey";

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "wishListId";

-- AlterTable
ALTER TABLE "WishList" DROP COLUMN "productId",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "_UserToWishList";

-- CreateTable
CREATE TABLE "WishListItem" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "wishListId" TEXT,

    CONSTRAINT "WishListItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WishList_userId_key" ON "WishList"("userId");

-- AddForeignKey
ALTER TABLE "WishList" ADD CONSTRAINT "WishList_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WishListItem" ADD CONSTRAINT "WishListItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WishListItem" ADD CONSTRAINT "WishListItem_wishListId_fkey" FOREIGN KEY ("wishListId") REFERENCES "WishList"("id") ON DELETE SET NULL ON UPDATE CASCADE;
