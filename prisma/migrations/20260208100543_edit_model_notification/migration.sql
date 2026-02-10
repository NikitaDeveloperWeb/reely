/*
  Warnings:

  - You are about to drop the column `views` on the `Views` table. All the data in the column will be lost.
  - You are about to drop the `History` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `HistoryItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Nitification` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId,videoId]` on the table `Views` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Views" DROP COLUMN "views";

-- DropTable
DROP TABLE "History";

-- DropTable
DROP TABLE "HistoryItem";

-- DropTable
DROP TABLE "Nitification";

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "type" TEXT,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Notification_id_idx" ON "Notification"("id");

-- CreateIndex
CREATE INDEX "Notification_userId_idx" ON "Notification"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Views_userId_videoId_key" ON "Views"("userId", "videoId");
