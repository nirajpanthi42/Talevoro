import { prisma } from "../config/db.js";
import { redis } from "../config/redis.js";
import { GraphQLError } from "graphql";
import { indexPost } from "./rag/indexing.service.js";

type CreatePostData = {
  title: string;
  content: string;
  userId: number;
};

type UpdatePostData = {
  title?: string;
  content?: string;
};

const POSTS_CACHE_KEY = "posts:all";
const POST_CACHE_TTL = 60;

// Indexing should not make an already-saved post operation fail.
async function safelyIndexPost(postId: number): Promise<void> {
  try {
    await indexPost(postId);
  } catch (error) {
    console.error(`Failed to index post ${postId}:`, error);
  }
}

export const postService = {
  // Create post
  create: async ({ title, content, userId }: CreatePostData) => {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true },
    });

    if (!user) {
      throw new GraphQLError("User not found");
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        author: { connect: { id: user.id } },
      },
    });

    await redis.del(POSTS_CACHE_KEY);

    // Automatically index the new post
    await safelyIndexPost(post.id);

    return post;
  },

  // Get all posts with Redis caching
  getAll: async () => {
    const cachedPosts = await redis.get(POSTS_CACHE_KEY);

    if (cachedPosts) {
      console.log("Redis cache HIT: posts:all");
      return JSON.parse(cachedPosts);
    }

    console.log("Redis cache MISS: posts:all");

    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });

    await redis.set(POSTS_CACHE_KEY, JSON.stringify(posts), {
      EX: POST_CACHE_TTL,
    });

    return posts;
  },

  // Get individual post with Redis caching
  getById: async (id: number) => {
    const cacheKey = `post:${id}`;

    const cachedPost = await redis.get(cacheKey);

    if (cachedPost) {
      console.log(`Redis cache HIT: ${cacheKey}`);
      return JSON.parse(cachedPost);
    }

    console.log(`Redis cache MISS: ${cacheKey}`);

    const post = await prisma.post.findUnique({
      where: { id },
    });

    if (post) {
      await redis.set(cacheKey, JSON.stringify(post), {
        EX: POST_CACHE_TTL,
      });
    }

    return post;
  },

  // Update only the owner's post
  update: async (id: number, userId: number, data: UpdatePostData) => {
    const post = await prisma.post.update({
      where: {
        id,
        authorId: userId,
      },
      data,
    });

    await redis.del([POSTS_CACHE_KEY, `post:${id}`]);

    // Re-index updated content
    await safelyIndexPost(post.id);

    return post;
  },

  // Delete only the owner's post
  delete: async (id: number, userId: number) => {
    await prisma.post.delete({
      where: {
        id,
        authorId: userId,
      },
    });

    await redis.del([POSTS_CACHE_KEY, `post:${id}`]);

    // post_chunks are deleted automatically through ON DELETE CASCADE
    return true;
  },
};