-- CreateEnum
CREATE TYPE "OAuthType" AS ENUM ('GOOGLE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "picture" TEXT NOT NULL,
    "oAuthType" "OAuthType" NOT NULL,
    "oAuthId" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_oAuthType_oAuthId_key" ON "User"("oAuthType", "oAuthId");
