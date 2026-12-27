import type { Request } from "express";
import { verifyToken } from "../utils/jwt.js";

export interface GraphQLContext {
  userId: number | null;
}

export async function createContext(
  { req }: { req: Request }
): Promise<GraphQLContext> {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return { userId: null };
  }

  const [scheme, token] = authorization.trim().split(/\s+/);

  if (scheme !== "Bearer" || !token) {
    return { userId: null };
  }

  try {
    return {
      userId: verifyToken(token),
    };
  } catch {
    return { userId: null };
  }
}