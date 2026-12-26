
import { prisma } from "../config/db.js";

type CreatePostData = {
  title: string;
  content: string;
  author: string;
};

type UpdatePostData = {
  title?: string;
  content?: string;
  author?: string;
};

export const postService = {
  // Create post
  create: (data: CreatePostData) =>
    prisma.post.create({
      data,
    }),

  // Get all posts
  getAll: () =>
    prisma.post.findMany({
      orderBy: {
        createdAt: "desc",
      },
    }),

  // Get post by ID
  getById: (id: number) =>
    prisma.post.findUnique({
      where: { id },
    }),

  // Update post
  update: (id: number, data: UpdatePostData) =>
    prisma.post.update({
      where: { id },
      data,
    }),

  // Delete post
  delete: async (id: number) => {
    await prisma.post.delete({
      where: { id },
    });

    return true;
  },
};
