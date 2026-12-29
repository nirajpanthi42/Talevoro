
"use client";

import { useState, FormEvent } from "react";
import { useLazyQuery } from "@apollo/client/react";
import {
  ArrowUp,
  Bot,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

// import ChatHeader from "../components/chat/chat-header";
import ChatHeader from "./components/chat/chat-header";
// import ChatMessage from "../components/chat/chat-message";
import ChatMessage from "./components/chat/chat-message";
// import { ASK_BLOG_AI } from "../graphql/queries/ask-blog-ai";
import { ASK_BLOG_AI } from "./graphql/queries/ask-blog-ai";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

interface AskBlogAIData {
  askBlogAI: {
    answer: string;
  };
}

interface AskBlogAIVariables {
  question: string;
}

const suggestions = [
  "What topics are discussed in this blog?",
  "Explain the latest blog posts.",
  "What can I learn from these articles?",
];

export default function HomePage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const [askBlogAI, { loading }] = useLazyQuery<
    AskBlogAIData,
    AskBlogAIVariables
  >(ASK_BLOG_AI, {
    fetchPolicy: "no-cache",
  });

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setQuestion("");

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: "user",
        content: userQuestion,
      },
    ]);

    try {
      const result = await askBlogAI({
        variables: {
          question: userQuestion,
        },
      });

      const answer = result.data?.askBlogAI?.answer;

      if (!answer) {
        throw new Error("AI returned an empty response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            error instanceof Error
              ? `Unable to get an answer: ${error.message}`
              : "Something went wrong. Please try again.",
        },
      ]);
    }
  }

  function askSuggestion(value: string) {
    setQuestion(value);
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-[#f8f8f7]">
      <ChatHeader />

      <section className="flex flex-1 flex-col overflow-y-auto">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-10 sm:px-8">

          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center">

              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-lg shadow-orange-600/20">
                <Bot size={34} />
              </div>

              <div className="text-center">
                <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold text-orange-600">
                  <Sparkles size={16} />
                  BLOG KNOWLEDGE ASSISTANT
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                  Ask anything about
                  <br />
                  <span className="text-orange-600">
                    your blog content.
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-zinc-500">
                  Ask questions about your indexed blog articles.
                  BlogAI retrieves relevant information and
                  generates answers using AI.
                </p>
              </div>

              <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => askSuggestion(suggestion)}
                    className="rounded-xl border border-zinc-200 bg-white p-4 text-left text-sm leading-6 text-zinc-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-zinc-950"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-7 py-5">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                />
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-sm text-zinc-500">
                  <LoaderCircle
                    size={19}
                    className="animate-spin text-orange-600"
                  />
                  BlogAI is thinking...
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-zinc-200 bg-white px-5 py-5 sm:px-8">
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-3xl items-end gap-3 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100"
        >
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder="Ask BlogAI anything about your articles..."
            rows={1}
            disabled={loading}
            className="max-h-32 min-h-12 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!question.trim() || loading}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp size={21} />
          </button>
        </form>

        <p className="mt-3 text-center text-xs text-zinc-400">
          BlogAI answers questions based on retrieved blog content.
        </p>
      </div>
    </main>
  );
}
