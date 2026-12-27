import { authService } from "../../services/auth.service.js";

export interface RegisterArgs {
  name: string;
  email: string;
  password: string;
}

export interface LoginArgs {
  email: string;
  password: string;
}

export const authMutations = {
  registerUser: async (_: unknown, args: RegisterArgs) => {
    return authService.registerUser(args);
  },

  loginUser: async (_: unknown, args: LoginArgs) => {
    return authService.loginUser(args);
  },
};