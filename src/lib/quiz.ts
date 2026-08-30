import { prisma } from "@/lib/prisma";

export interface SM2Input {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
}

export interface SM2Result extends SM2Input {
  nextReviewDate: Date;
}

const MIN_EASE_FACTOR = 1.3;
const DEFAULT_EASE_FACTOR = 2.5;

/// Standard SM-2 scheduling: grade is 0-5 (0 = total blackout, 5 = perfect recall).
export function computeNextReview(
  state: SM2Input,
  grade: number,
  now: Date = new Date()
): SM2Result {
  let { easeFactor, intervalDays, repetitions } = state;

  if (grade < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
  }

  easeFactor = Math.max(
    MIN_EASE_FACTOR,
    easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  );

  const nextReviewDate = new Date(now);
  nextReviewDate.setDate(nextReviewDate.getDate() + intervalDays);

  return { easeFactor, intervalDays, repetitions, nextReviewDate };
}

export const NEW_CARD_STATE: SM2Input = {
  easeFactor: DEFAULT_EASE_FACTOR,
  intervalDays: 0,
  repetitions: 0,
};

type DueCardResult =
  | { card: null; reason: "caught-up" | "no-questions" }
  | { card: NonNullable<Awaited<ReturnType<typeof fetchQuestionWithOptions>>>; reason: null };

async function fetchQuestionWithOptions(questionId: number) {
  return prisma.question.findUnique({
    where: { id: questionId },
    include: { options: true, topic: true },
  });
}

/// Finds the next card to show: the most-overdue due card, or an unseen
/// question if nothing is due yet, or null if the user is caught up.
export async function getDueCard(userId: string): Promise<DueCardResult> {
  const dueState = await prisma.cardState.findFirst({
    where: { userId, nextReviewDate: { lte: new Date() } },
    orderBy: { nextReviewDate: "asc" },
  });

  if (dueState) {
    const question = await fetchQuestionWithOptions(dueState.questionId);
    if (question) return { card: question, reason: null };
  }

  const unseen = await prisma.question.findFirst({
    where: { cardStates: { none: { userId } } },
    include: { options: true, topic: true },
  });

  if (unseen) return { card: unseen, reason: null };

  const totalQuestions = await prisma.question.count();
  return { card: null, reason: totalQuestions === 0 ? "no-questions" : "caught-up" };
}

/// Topic-level mastery derived from how far out each card's interval has
/// stretched — a card with no state yet counts as 0% mastered.
const MASTERY_INTERVAL_TARGET_DAYS = 21;

export interface TopicMastery {
  topicId: number;
  topicName: string;
  masteryPct: number;
  cardCount: number;
}

export async function getTopicMastery(userId: string): Promise<TopicMastery[]> {
  const topics = await prisma.topic.findMany({
    include: {
      questions: {
        include: {
          cardStates: { where: { userId } },
        },
      },
    },
  });

  return topics.map((topic) => {
    const cardCount = topic.questions.length;
    if (cardCount === 0) {
      return { topicId: topic.id, topicName: topic.name, masteryPct: 0, cardCount: 0 };
    }

    const totalScore = topic.questions.reduce((sum, question) => {
      const state = question.cardStates[0];
      const score = state
        ? Math.min(state.intervalDays / MASTERY_INTERVAL_TARGET_DAYS, 1)
        : 0;
      return sum + score;
    }, 0);

    return {
      topicId: topic.id,
      topicName: topic.name,
      masteryPct: Math.round((totalScore / cardCount) * 100),
      cardCount,
    };
  });
}
