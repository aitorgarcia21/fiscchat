import type { JSX } from "react";

import { cn } from "@/lib/utils";

/**
 * SuggestionChips — grille de boutons-pilules proposant des questions types.
 * Affichée typiquement sur l'écran d'accueil d'une nouvelle conversation.
 */

export interface SuggestionChipsProps {
  suggestions: { domain: string; question: string }[];
  onPick: (question: string) => void;
  className?: string;
}

export function SuggestionChips({
  suggestions,
  onPick,
  className,
}: SuggestionChipsProps): JSX.Element | null {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className={cn("grid grid-cols-1 gap-2 sm:grid-cols-2", className)}>
      {suggestions.map((suggestion, index) => (
        <button
          key={`${suggestion.domain}-${index}`}
          type="button"
          onClick={() => onPick(suggestion.question)}
          className="flex flex-col items-start gap-1 rounded-2xl border border-[#E7E0D6] bg-white px-4 py-3 text-left shadow-sm transition-colors hover:border-[#1F5C4B]/40 hover:bg-[#1F5C4B]/5"
        >
          <span className="text-[11px] font-semibold uppercase tracking-wide text-[#C4553B]/80">
            {suggestion.domain}
          </span>
          <span className="text-sm leading-snug text-[#26211B]">
            {suggestion.question}
          </span>
        </button>
      ))}
    </div>
  );
}
