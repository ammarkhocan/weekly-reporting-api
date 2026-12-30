import { db } from "../src/lib/db";
import { dataTopics } from "./data/topics";

async function main() {
  console.log("🌱 Starting database seeding...");

  for (const [index, dataTopic] of dataTopics.entries()) {
    const id = `seed-topic-${index + 1}`;

    const topic = await db.topic.upsert({
      where: { id },
      update: dataTopic,
      create: {
        id,
        ...dataTopic,
      },
    });

    console.log(`📌 Topic: ${topic.title}`);
  }

  console.log("✅ Topic seeding completed successfully!");
}

main()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
