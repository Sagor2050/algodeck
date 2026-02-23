"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/// Get the next adaptive question based on user's performance
export async function getAdaptiveQuestion(userId: string) {
  const result = await prisma.$queryRaw<[{ id: number }]>`
    SELECT q.id
    FROM "Question" q
    LEFT JOIN (
      SELECT "questionId", COUNT(*) as fails
      FROM "Attempt"
      WHERE "userId" = ${userId} AND "isCorrect" = false
      GROUP BY "questionId"
    ) f ON q.id = f."questionId"
    ORDER BY (COALESCE(f.fails, 0) + 1) * random() DESC
    LIMIT 1
  `;

  if (!result.length) return null;

  return await prisma.question.findUnique({
    where: { id: result[0].id },
    include: { options: true }
  });
}

/// Record a user's attempt at answering a question
export async function submitAttempt(userId: string, questionId: number, isCorrect: boolean) {
  await prisma.attempt.create({
    data: {
      userId: userId,
      questionId: questionId,
      isCorrect: isCorrect,
    },
  });

  revalidatePath("/quiz");
}

/// Get or generate AI explanation for a question
export async function getExplanation(questionId: number) {
  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { content: true, explanation: true }
  });

  if (question?.explanation) {
    return question.explanation;
  }

  // Placeholder: integrate with AI service (OpenAI, Claude, etc.)
  const aiGeneratedText = "AI logic goes here...";

  await prisma.question.update({
    where: { id: questionId },
    data: { explanation: aiGeneratedText }
  });

  return aiGeneratedText;
}