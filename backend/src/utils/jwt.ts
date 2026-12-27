import "dotenv/config";
import jwt from "jsonwebtoken";

const secret = "da859e453adafd7adb4bae18dcb9704b5afbb8f320ea585e06a1dc32a804227d";

if (!secret) {
  throw new Error("JWT_SECRET is required");
}

export function generateToken(userId: number): string {
  return jwt.sign({}, secret, {
    subject: String(userId),
    algorithm: "HS256",
    expiresIn: "1h",
    issuer: "blogapp",
  });
}

export function verifyToken(token: string): number {
  const payload = jwt.verify(token, secret, {
    algorithms: ["HS256"],
    issuer: "blogapp",
  });

  if (typeof payload === "string" || !payload.sub) {
    throw new Error("Invalid token");
  }

  const userId = Number(payload.sub);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("Invalid user ID");
  }

  return userId;
}