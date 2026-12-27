export const userAuthTypeDefs = `#graphql
  type User {
    id: Int!
    name: String!
    email: String!
  }

  type UserAuthPayload {
    token: String!
    user: User!
  }

  extend type Mutation {
    registerUser(
      name: String!
      email: String!
      password: String!
    ): UserAuthPayload!

    loginUser(
      email: String!
      password: String!
    ): UserAuthPayload!
  }
`;