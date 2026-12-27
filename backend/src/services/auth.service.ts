import bcrypt from "bcrypt";
import { GraphQLError } from "graphql";
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/jwt.js";

interface RegisterArgs {
  name: string;
  email: string;
  password: string;
}

interface LoginArgs {
  email: string;
  password: string;
}

export const authService = {
  async registerUser({ name, email, password }: RegisterArgs) {
    const normalizedEmail = email.trim().toLowerCase();

    if (!name.trim() || !normalizedEmail) {
      throw new GraphQLError("Name and email are required");
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new GraphQLError(
        "Password must be at least 8 characters and at most 72 bytes"
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new GraphQLError("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return {
      user,
      token: generateToken(user.id),
    };
  },

  async loginUser({ email, password }: LoginArgs) {
    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new GraphQLError("Invalid email or password", {
        extensions: { code: "UNAUTHENTICATED" },
      });
    }

    return {
      token: generateToken(user.id),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    };
  },
};