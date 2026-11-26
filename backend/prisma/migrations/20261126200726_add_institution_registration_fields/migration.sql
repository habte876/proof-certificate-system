/*
  Warnings:

  - A unique constraint covering the columns `[registrationNumber]` on the table `Institution` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `address` to the `Institution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contactPerson` to the `Institution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Institution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `registrationNumber` to the `Institution` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Institution" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "contactPerson" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "registrationNumber" TEXT NOT NULL,
ADD COLUMN     "rejectionReason" TEXT,
ADD COLUMN     "reviewedAt" TIMESTAMP(3),
ADD COLUMN     "website" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Institution_registrationNumber_key" ON "Institution"("registrationNumber");
