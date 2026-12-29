
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function ChatMessage({
  role,
  content,
}: ChatMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <div className={`flex gap-4 ${isAssistant ? "" : "flex-row-reverse"}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isAssistant
            ? "bg-orange-600 text-white"
            : "bg-zinc-200 text-zinc-700"
        }`}
      >
        {isAssistant ? <Bot size={19} /> : <User size={19} />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-5 py-4 ${
          isAssistant
            ? "rounded-tl-sm bg-white text-zinc-800 shadow-sm ring-1 ring-zinc-200"
            : "rounded-tr-sm bg-zinc-900 text-white"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm leading-7">
          {content}
        </p>
      </div>
    </div>
  );
}
