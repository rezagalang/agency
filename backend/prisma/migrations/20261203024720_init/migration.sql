-- CreateTable
CREATE TABLE "CaseCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CaseCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CaseProject" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT,
    "industry" TEXT,
    "location" TEXT,
    "website" TEXT,
    "clientAbout" TEXT,
    "challengesIntro" TEXT,
    "challenges" JSONB,
    "approachIntro" TEXT,
    "approach" JSONB,
    "results" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaseProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CaseCategoryToCaseProject" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CaseCategoryToCaseProject_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "CaseCategory_slug_key" ON "CaseCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "CaseProject_slug_key" ON "CaseProject"("slug");

-- CreateIndex
CREATE INDEX "_CaseCategoryToCaseProject_B_index" ON "_CaseCategoryToCaseProject"("B");

-- AddForeignKey
ALTER TABLE "_CaseCategoryToCaseProject" ADD CONSTRAINT "_CaseCategoryToCaseProject_A_fkey" FOREIGN KEY ("A") REFERENCES "CaseCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CaseCategoryToCaseProject" ADD CONSTRAINT "_CaseCategoryToCaseProject_B_fkey" FOREIGN KEY ("B") REFERENCES "CaseProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;