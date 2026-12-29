
import { authResolvers } from "../auth/resolvers.js";
import { postResolvers } from "../post/resolvers.js";
import { aiResolvers } from "./ resolvers.js";

export const mutationResolvers = {
  Mutation: {
    // Authentication
    registerUser: authResolvers.Mutation.registerUser,
    loginUser: authResolvers.Mutation.loginUser,

    // Blog posts
    createPost: postResolvers.Mutation.createPost,
    updatePost: postResolvers.Mutation.updatePost,
    deletePost: postResolvers.Mutation.deletePost,
  },
};
