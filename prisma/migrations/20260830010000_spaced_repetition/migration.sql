-- AlterTable
ALTER TABLE "Attempt" ADD COLUMN     "grade" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "Topic" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Topic_name_key" ON "Topic"("name");

-- AlterTable: add topicId as nullable first so we can backfill it from the
-- existing free-text "topic" column before enforcing NOT NULL.
ALTER TABLE "Question" ADD COLUMN     "topicId" INTEGER;

-- Backfill: one Topic row per distinct existing topic label, then point
-- each Question at its new Topic row.
INSERT INTO "Topic" ("name")
SELECT DISTINCT "topic" FROM "Question";

UPDATE "Question" q
SET "topicId" = t."id"
FROM "Topic" t
WHERE t."name" = q."topic";

-- Now that every row has a topicId, enforce NOT NULL and drop the old column.
ALTER TABLE "Question" ALTER COLUMN "topicId" SET NOT NULL;
ALTER TABLE "Question" DROP COLUMN "topic";

-- CreateTable
CREATE TABLE "CardState" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "questionId" INTEGER NOT NULL,
    "easeFactor" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "intervalDays" INTEGER NOT NULL DEFAULT 0,
    "repetitions" INTEGER NOT NULL DEFAULT 0,
    "nextReviewDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastReviewedAt" TIMESTAMP(3),

    CONSTRAINT "CardState_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CardState_userId_nextReviewDate_idx" ON "CardState"("userId", "nextReviewDate");

-- CreateIndex
CREATE UNIQUE INDEX "CardState_userId_questionId_key" ON "CardState"("userId", "questionId");

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CardState" ADD CONSTRAINT "CardState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CardState" ADD CONSTRAINT "CardState_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;
