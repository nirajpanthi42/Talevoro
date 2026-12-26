"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const express5_1 = require("@as-integrations/express5");
const body_parser_1 = __importDefault(require("body-parser"));
const server_1 = require("@apollo/server");
const axios_1 = __importDefault(require("axios"));
async function startServer() {
    const app = (0, express_1.default)();
    const port = 8000;
    const server = new server_1.ApolloServer({
        typeDefs: `


    type user{
  

    id:ID!,
    name:String!,
    username:String!,
    emailaddress:String!

    }


    type Todo{
id:ID!,
title:String!,
Completed:Boolean,
user:user
    }

    type Query {
    GetTodos:[Todo]
GetAllUsers:[user]
GetUser(id:ID!):user

  


    }
    
    `,
        resolvers: {
            Todo: {
                user: async (todo) => (await axios_1.default.get(`https://jsonplaceholder.typicode.com/users/${todo.id}`)).data
            },
            Query: {
                GetTodos: async () => (await axios_1.default.get("https://jsonplaceholder.typicode.com/todos")).data,
                GetAllUsers: async () => (await axios_1.default.get("https://jsonplaceholder.typicode.com/users")).data,
                GetUser: async (parsent, { id }) => (await axios_1.default.get(`https://jsonplaceholder.typicode.com/users/${id}`)).data
            }
        }
    });
    app.use(body_parser_1.default.json());
    app.use((0, cors_1.default)());
    await server.start();
    app.use("/graphql", (0, express5_1.expressMiddleware)(server));
    app.listen(port, () => {
        console.log("server start");
    });
}
startServer();
//# sourceMappingURL=index.js.map