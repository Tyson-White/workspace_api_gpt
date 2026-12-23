-- CreateTable
CREATE TABLE "TestUserModel" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "TestUserModel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TestUserModel_name_key" ON "TestUserModel"("name");
