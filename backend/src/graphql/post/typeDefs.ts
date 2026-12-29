export const postTypeDefs = `#graphql
  type Post {
    id: Int!
    title: String!
    content: String!
    author: String!
    authorId: Int
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    getPosts: [Post!]!
    getPost(id: Int!): Post
  }

  type Mutation {
    createPost(title: String!, content: String!): Post!

    updatePost(
      id: Int!
      title: String
      content: String
    ): Post!

    deletePost(id: Int!): Boolean!
  }
`;