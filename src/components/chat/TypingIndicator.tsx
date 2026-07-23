import type { JSX } from "react";

import { cn } from "@/lib/utils";

/**
 * TypingIndicator — trois points animés (bounce décalé) dans une bulle
 * assistant, affiché pendant que FiscChat « rédige » sa réponse.
 */

export interface TypingIndicatorProps {
  className?: string;
}

const DOT_DELAYS_MS = [0, 150, 300];

export function TypingIndicator({ className }: TypingIndicatorProps): JSX.Element {
  return (
    <div className={cn("flex justify-start gap-3", className)}>
      <div
        aria-hidden
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5C4B] text-sm font-semibold text-white shadow-sm"
      >
        F
      </div>
      <div
        role="status"
        aria-label="FiscChat rédige sa réponse"
        className="rounded-2xl rounded-tl-md border border-[#E7E0D6] bg-white px-4 py-3 shadow-sm"
      >
        <div className="flex items-center gap-1.5 py-1">
          {DOT_DELAYS_MS.map((delay) => (
            <span
              key={delay}
              className="h-2 w-2 animate-bounce rounded-full bg-[#1F5C4B]/60"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
