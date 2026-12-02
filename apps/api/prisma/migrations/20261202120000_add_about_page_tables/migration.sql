-- CreateEnum
CREATE TYPE "LanguageProficiency" AS ENUM ('NATIVE', 'FLUENT', 'PROFESSIONAL', 'CONVERSATIONAL');

-- CreateTable
CREATE TABLE "focus_areas" (
    "id" SERIAL NOT NULL,
    "profileId" INTEGER NOT NULL DEFAULT 1,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "focus_areas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "focus_area_skills" (
    "focusAreaId" INTEGER NOT NULL,
    "skillId" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "focus_area_skills_pkey" PRIMARY KEY ("focusAreaId","skillId")
);

-- CreateTable
CREATE TABLE "education" (
    "id" SERIAL NOT NULL,
    "profileId" INTEGER NOT NULL DEFAULT 1,
    "degree" TEXT NOT NULL,
    "school" TEXT NOT NULL,
    "startYear" INTEGER,
    "endYear" INTEGER,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "education_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "languages" (
    "id" SERIAL NOT NULL,
    "profileId" INTEGER NOT NULL DEFAULT 1,
    "name" TEXT NOT NULL,
    "proficiency" "LanguageProficiency" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "languages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "focus_areas_profileId_idx" ON "focus_areas"("profileId");

-- CreateIndex
CREATE INDEX "focus_area_skills_skillId_idx" ON "focus_area_skills"("skillId");

-- CreateIndex
CREATE INDEX "education_profileId_idx" ON "education"("profileId");

-- CreateIndex
CREATE UNIQUE INDEX "languages_profileId_name_key" ON "languages"("profileId", "name");

-- AddForeignKey
ALTER TABLE "focus_areas" ADD CONSTRAINT "focus_areas_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "focus_area_skills" ADD CONSTRAINT "focus_area_skills_focusAreaId_fkey" FOREIGN KEY ("focusAreaId") REFERENCES "focus_areas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "focus_area_skills" ADD CONSTRAINT "focus_area_skills_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "education" ADD CONSTRAINT "education_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "languages" ADD CONSTRAINT "languages_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Row-level security (RLS), like the tables in the init migration: blocks
-- Supabase's public REST API from these tables. The NestJS API connects as the
-- database owner, which bypasses RLS.
ALTER TABLE "focus_areas" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "focus_area_skills" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "education" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "languages" ENABLE ROW LEVEL SECURITY;
