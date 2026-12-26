


import { postService } from "../../services/ post.service";

export const postMutations = {
  createPost: (
    _: unknown,
    { title, content, author }: { title: string; content: string; author: string }
  ) => postService.create({ title, content, author }),

  updatePost: (
    _: unknown,
    { id, title, content, author }: {
      id: number;
      title: string;
      content: string;
      author: string;
    }
  ) => postService.update(id, { title, content, author }),

  deletePost: async (_: unknown, { id }: { id: number }) => {
    await postService.delete(id);
    return true;
  },
};