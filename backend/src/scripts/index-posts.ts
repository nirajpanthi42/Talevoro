
import { prisma } from "../config/db.js";
import { indexPost } from "../services/rag/indexing.service.js";

async function main() {
  try {
    const posts = await prisma.post.findMany({
      select: { id: true },
    });

    console.log(`Found ${posts.length} posts`);

    for (const post of posts) {
      await indexPost(post.id);
    }

    console.log("All posts indexed successfully");
  } catch (error) {
    console.error("Indexing failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
