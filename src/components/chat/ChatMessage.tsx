import type { JSX } from "react";

import type { ChatMessageData } from "@/types/kb";
import { MarkdownLite } from "@/lib/markdown-lite";
import { AnswerCard } from "@/components/chat/AnswerCard";
import { cn } from "@/lib/utils";

/**
 * ChatMessage — une bulle de conversation.
 * Utilisateur : fond vert #1F5C4B, texte blanc, alignée à droite.
 * Assistant : fond blanc, bordure #E7E0D6, avatar « F » rond vert, alignée à
 * gauche ; le contenu est rendu en markdown via MarkdownLite.
 */

export interface ChatMessageProps {
  message: ChatMessageData;
  className?: string;
}

function formatTime(timestamp: ChatMessageData["timestamp"]): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function ChatMessage({ message, className }: ChatMessageProps): JSX.Element {
  const time = formatTime(message.timestamp);

  if (message.role === "user") {
    return (
      <div className={cn("flex justify-end", className)}>
        <div className="max-w-[85%] sm:max-w-[75%]">
          <div className="whitespace-pre-wrap rounded-2xl rounded-br-md bg-[#1F5C4B] px-4 py-3 text-[15px] leading-relaxed text-white shadow-sm">
            {message.content}
          </div>
          {time !== "" && (
            <p className="mt-1 text-right text-xs text-[#26211B]/45">{time}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex justify-start gap-3", className)}>
      <div
        aria-hidden
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5C4B] text-sm font-semibold text-white shadow-sm"
      >
        F
      </div>
      <div className="max-w-[85%] sm:max-w-[80%]">
        <div className="rounded-2xl rounded-tl-md border border-[#E7E0D6] bg-white px-4 py-3 shadow-sm">
          <MarkdownLite text={message.content} />
        </div>
        {message.entries && message.entries.length > 0 && (
          <AnswerCard entries={message.entries} className="mt-3" />
        )}
        {time !== "" && <p className="mt-1 text-xs text-[#26211B]/45">{time}</p>}
      </div>
    </div>
  );
}
