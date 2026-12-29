CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE "post_chunks" (
    "id" SERIAL PRIMARY KEY,
    "post_id" INTEGER NOT NULL,
    "chunk_index" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "embedding" vector(1536) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_chunks_post_id_fkey"
        FOREIGN KEY ("post_id")
        REFERENCES "posts"("id")
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT "post_chunks_post_id_chunk_index_key"
        UNIQUE ("post_id", "chunk_index")
);

CREATE INDEX "post_chunks_embedding_idx"
ON "post_chunks"
USING hnsw ("embedding" vector_cosine_ops);