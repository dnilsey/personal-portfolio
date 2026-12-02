-- DropForeignKey
ALTER TABLE "focus_area_skills" DROP CONSTRAINT "focus_area_skills_focusAreaId_fkey";

-- DropForeignKey
ALTER TABLE "focus_area_skills" DROP CONSTRAINT "focus_area_skills_skillId_fkey";

-- AlterTable
ALTER TABLE "skills" ADD COLUMN     "focusAreaId" INTEGER,
ADD COLUMN     "focusSortOrder" INTEGER NOT NULL DEFAULT 0;

-- DropTable
DROP TABLE "focus_area_skills";

-- CreateIndex
CREATE INDEX "skills_focusAreaId_idx" ON "skills"("focusAreaId");

-- AddForeignKey
ALTER TABLE "skills" ADD CONSTRAINT "skills_focusAreaId_fkey" FOREIGN KEY ("focusAreaId") REFERENCES "focus_areas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

