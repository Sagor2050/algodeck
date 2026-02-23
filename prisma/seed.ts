import { prisma } from "@/lib/prisma";
import seedData from "./seed.json";

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.attempt.deleteMany();
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();

  // Insert questions with options
  for (const question of seedData) {
    const createdQuestion = await prisma.question.create({
      data: {
        content: question.content,
        topic: question.topic,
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
