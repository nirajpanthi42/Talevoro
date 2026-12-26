import { postQueries } from "./queries.js";
import { postMutations } from "./mutations.js";

export const postResolvers = {
  Query: postQueries,
  Mutation: postMutations,

  Post: {
    createdAt: (post: { createdAt: Date }) =>
      post.createdAt.toISOString(),

    updatedAt: (post: { updatedAt: Date }) =>
      post.updatedAt.toISOString(),
  },
};