export const aiTypeDefs = `#graphql
  type AISource {
    post_id: Int!
    title: String!
    author: String!
    content: String!
    similarity: Float!
  }

  type AIResponse {
    answer: String!
    sources: [AISource!]!
  }

  extend type Query {
    askBlogAI(question: String!): AIResponse!
  }
`;