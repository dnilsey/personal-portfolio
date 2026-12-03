-- AlterTable
ALTER TABLE "experiences" ADD COLUMN     "isLeadership" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "profileId" INTEGER NOT NULL DEFAULT 1,
ALTER COLUMN "startDate" SET DATA TYPE DATE,
ALTER COLUMN "endDate" SET DATA TYPE DATE;

-- CreateIndex
CREATE INDEX "experiences_profileId_idx" ON "experiences"("profileId");

-- AddForeignKey
ALTER TABLE "experiences" ADD CONSTRAINT "experiences_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

