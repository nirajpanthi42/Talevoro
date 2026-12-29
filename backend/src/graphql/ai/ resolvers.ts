import { askBlogAI } from "../../services/rag/rag.service.js";

export const aiResolvers = {
  Query: {
    askBlogAI: async (
      _: unknown,
      args: { question: string }
    ) => {
      const question = args.question.trim();

      if (!question) {
        throw new Error("Question cannot be empty");
      }

      return await askBlogAI(question);
    },
  },
};