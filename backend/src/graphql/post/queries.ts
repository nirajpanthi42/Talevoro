
import { postService } from "../../services/ post.service";

export const postQueries = {
  getPosts: () => postService.getAll(),

  getPost: (_: unknown, { id }: { id: number }) =>
    postService.getById(id),
};