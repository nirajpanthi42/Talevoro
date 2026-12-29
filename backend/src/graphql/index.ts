import { userAuthTypeDefs, authResolvers } from "./auth/index.js";
import { postTypeDefs, postResolvers } from "./post/index.js";
import { aiTypeDefs, aiResolvers } from "./ai/ index.js";

export const typeDefs = [
  postTypeDefs,
  userAuthTypeDefs,
  aiTypeDefs,
];

export const resolvers = {
  Query: {
    ...postResolvers.Query,
    ...aiResolvers.Query,
  },

  Mutation: {
    ...postResolvers.Mutation,
    ...authResolvers.Mutation,
  },

  Post: {
    ...postResolvers.Post,
  },
};