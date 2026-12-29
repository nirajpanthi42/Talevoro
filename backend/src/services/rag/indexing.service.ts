import { prisma } from "../../config/db.js";
import { splitIntoChunks } from "./chunk.service.js";
import { generateEmbedding } from "./embedding.service.js";

export async function indexPost(postId: number): Promise<void> {
  // 1. Find the blog post
  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  // 2. Combine title and content
  const text = `${post.title}\n\n${post.content}`;

  // 3. Split into chunks
  const chunks = splitIntoChunks(text, 1000, 200);

  // 4. Generate embeddings
  const indexedChunks = await Promise.all(
    chunks.map(async (content, index) => ({
      content,
      index,
      embedding: await generateEmbedding(content),
    }))
  );

  // 5. Replace existing chunks in a transaction
  await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`
      DELETE FROM "post_chunks"
      WHERE "post_id" = ${postId}
    `;

    for (const chunk of indexedChunks) {
      const vector = `[${chunk.embedding.join(",")}]`;

      await tx.$executeRaw`
        INSERT INTO "post_chunks"
          ("post_id", "chunk_index", "content", "embedding")
        VALUES (
          ${postId},
          ${chunk.index},
          ${chunk.content},
          ${vector}::vector
        )
      `;
    }
  });

  console.log(`Post ${postId} indexed successfully`);
}