import { authMutations } from "./mutations.js";
import type { RegisterArgs, LoginArgs } from "./mutations.js";

export const authResolvers = {
  Mutation: {
    registerUser: (_: unknown, args: RegisterArgs) =>
      authMutations.registerUser(_, args),

    loginUser: (_: unknown, args: LoginArgs) =>
      authMutations.loginUser(_, args),
  },
};