
import { gql } from "@apollo/client";

export const ASK_BLOG_AI = gql`
  query AskBlogAI($question: String!) {
    askBlogAI(question: $question) {
      answer
    }
  }
`;
