-- DropForeignKey
ALTER TABLE "social_links" DROP CONSTRAINT "social_links_profileId_fkey";

-- DropForeignKey
ALTER TABLE "focus_areas" DROP CONSTRAINT "focus_areas_profileId_fkey";

-- DropForeignKey
ALTER TABLE "education" DROP CONSTRAINT "education_profileId_fkey";

-- DropForeignKey
ALTER TABLE "languages" DROP CONSTRAINT "languages_profileId_fkey";

-- DropForeignKey
ALTER TABLE "experiences" DROP CONSTRAINT "experiences_profileId_fkey";

-- DropIndex
DROP INDEX "social_links_profileId_platform_key";

-- DropIndex
DROP INDEX "focus_areas_profileId_idx";

-- DropIndex
DROP INDEX "education_profileId_idx";

-- DropIndex
DROP INDEX "languages_profileId_name_key";

-- DropIndex
DROP INDEX "experiences_profileId_idx";

-- AlterTable
ALTER TABLE "social_links" DROP COLUMN "profileId";

-- AlterTable
ALTER TABLE "focus_areas" DROP COLUMN "profileId";

-- AlterTable
ALTER TABLE "education" DROP COLUMN "profileId";

-- AlterTable
ALTER TABLE "languages" DROP COLUMN "profileId";

-- AlterTable
ALTER TABLE "experiences" DROP COLUMN "profileId";

-- CreateIndex
CREATE UNIQUE INDEX "social_links_platform_key" ON "social_links"("platform");

-- CreateIndex
CREATE UNIQUE INDEX "languages_name_key" ON "languages"("name");

