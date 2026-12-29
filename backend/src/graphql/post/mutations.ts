import { postService } from "../../services/ post.service";
import { GraphQLError } from "graphql";
import type { GraphQLContext } from "../context.js";

function requireUser(context: GraphQLContext): number {
  if (!context.userId) {
    throw new GraphQLError("Authentication required", {
      extensions: {
        code: "UNAUTHENTICATED",
      },
    });
  }

  return context.userId;
}

export const postMutations = {
  // Create post
  createPost: (
    _: unknown,
    args: {
      title: string;
      content: string;
    },
    context: GraphQLContext
  ) => {
    const userId = requireUser(context);

    return postService.create({
      title: args.title,
      content: args.content,
      userId,
    });
  },

  // Update own post
  updatePost: (
    _: unknown,
    args: {
      id: number;
      title?: string;
      content?: string;
    },
    context: GraphQLContext
  ) => {
    const userId = requireUser(context);

    return postService.update(args.id, userId, {
      ...(args.title !== undefined && { title: args.title }),
      ...(args.content !== undefined && { content: args.content }),
    });
  },

  // Delete own post
  deletePost: async (
    _: unknown,
    args: { id: number },
    context: GraphQLContext
  ) => {
    const userId = requireUser(context);

    return postService.delete(args.id, userId);
  },
};