
import express from "express";
import cors from "cors";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import { typeDefs, resolvers } from "./graphql/index.js";
import { createContext } from "./graphql/context.js";
import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redis.js";

const PORT = 8000;

async function init(): Promise<void> {
  const app = express();

  // Allow requests from Next.js frontend
  app.use(
    cors({
      origin: "http://localhost:3000",
      credentials: true,
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  // Connect databases
  await connectDB();
  await connectRedis();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  // GraphQL endpoint
  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server, {
      context: createContext,
    })
  );

  app.listen(PORT, () => {
    console.log(
      `GraphQL server running at http://localhost:${PORT}/graphql`
    );
  });
}

init().catch((error: unknown) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
