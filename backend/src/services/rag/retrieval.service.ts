
import { prisma } from "../../config/db.js";
import { generateEmbedding } from "./embedding.service.js";

export type RetrievedChunk = {
  content: string;
  post_id: number;
  title: string;
  author: string;
  similarity: number;
};

export async function retrieveRelevantChunks(
  question: string,
  limit = 5
): Promise<RetrievedChunk[]> {
  // 1. Generate Gemini embedding
  const embedding = await generateEmbedding(question);

  const vector = `[${embedding.join(",")}]`;

  // 2. Retrieve similar blog chunks
  const chunks = await prisma.$queryRaw<RetrievedChunk[]>`
    SELECT
      pc.content,
      pc.post_id,
      p.title,
      COALESCE(u.name, 'Unknown') AS author,
      1 - (pc.embedding <=> ${vector}::vector) AS similarity
    FROM "post_chunks" pc
    INNER JOIN "posts" p
      ON p.id = pc.post_id
    LEFT JOIN "User" u
      ON u.id = p."authorId"
    WHERE pc.embedding IS NOT NULL
    ORDER BY pc.embedding <=> ${vector}::vector
    LIMIT ${limit}
  `;

  return chunks;
}
