import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";




import {postTypeDefs} from "./graphql/post/typeDefs"

import { postResolvers } from "./graphql/post";

const PORT = 8000;

async function init(): Promise<void> {
  const app = express();

  const server = new ApolloServer({
    typeDefs: postTypeDefs,
    resolvers: postResolvers,
  });

  await server.start();

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server)
  );

  app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
  });
}

init().catch((error: unknown) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});