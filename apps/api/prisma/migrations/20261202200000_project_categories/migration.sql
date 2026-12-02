-- AlterTable
ALTER TABLE "projects" DROP COLUMN "category",
ADD COLUMN     "categories" "ProjectCategory"[];

