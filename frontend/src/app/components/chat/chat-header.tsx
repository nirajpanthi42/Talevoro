
import { Bot, Sparkles, Circle } from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-5 sm:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
          <Bot size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-zinc-950">
            Blog<span className="text-orange-600">AI</span>
          </h1>
          <p className="text-xs text-zinc-500">
            Your blog knowledge assistant
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-2">
        <Circle size={8} className="fill-green-500 text-green-500" />
        <span className="text-xs font-medium text-zinc-600">
          AI Assistant
        </span>
        <Sparkles size={14} className="text-orange-500" />
      </div>
    </header>
  );
}
