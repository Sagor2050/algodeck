import { prisma } from "@/lib/prisma";
import seedData from "./seed.json";

async function main() {
  console.log("Seeding database...");

  // Clear existing data (CardState cascades from Question deletion)
  await prisma.attempt.deleteMany();
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();

  // Upsert one Topic row per distinct topic label in the seed data
  const topicNames = [...new Set(seedData.map((q) => q.topic))];
  const topicIdByName = new Map<string, number>();
  for (const name of topicNames) {
    const topic = await prisma.topic.upsert({
      where: { name },
      create: { name },
      update: {},
    });
    topicIdByName.set(name, topic.id);
  }

  // Insert questions with options
  for (const question of seedData) {
    const createdQuestion = await prisma.question.create({
      data: {
        content: question.content,
        topicId: topicIdByName.get(question.topic)!,
        difficulty: question.difficulty,
      },
    });

    // Insert options for this question
    for (const option of question.options) {
      await prisma.option.create({
        data: {
          content: option.content,
          isCorrect: option.isCorrect,
          questionId: createdQuestion.id,
        },
      });
    }
  }

  console.log(" Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
