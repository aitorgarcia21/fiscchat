import { ExternalLink, Landmark } from "lucide-react";
import type { JSX } from "react";

import type { KbEntry } from "@/types/kb";
import { MarkdownLite } from "@/lib/markdown-lite";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * AnswerCard — carte affichée sous une réponse de l'assistant.
 * Pour chaque entrée de la base de connaissances : titre, badge domaine,
 * réponse en markdown, puis bloc « Sources officielles » avec liens externes
 * et bouton discret « Vérifier sur Légifrance » pour les URL Légifrance.
 */

export interface AnswerCardProps {
  entries: { entry: KbEntry; domain: string }[];
  className?: string;
}

function isLegifrance(url: string): boolean {
  return url.toLowerCase().includes("legifrance");
}

export function AnswerCard({ entries, className }: AnswerCardProps): JSX.Element | null {
  if (entries.length === 0) {
    return null;
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {entries.map(({ entry, domain }) => (
        <article
          key={entry.id}
          className="rounded-2xl border border-[#E7E0D6] bg-white p-5 shadow-sm"
        >
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base font-semibold leading-snug text-[#26211B]">
              {entry.title}
            </h3>
            <Badge
              variant="outline"
              className="border-[#1F5C4B]/30 bg-[#1F5C4B]/5 font-medium text-[#1F5C4B]"
            >
              {domain}
            </Badge>
          </div>

          <MarkdownLite text={entry.answer} />

          {entry.sources.length > 0 && (
            <div className="mt-4 border-t border-[#E7E0D6] pt-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#26211B]/55">
                Sources officielles
              </p>
              <ul className="flex flex-col gap-1.5">
                {entry.sources.map((source, sourceIndex) => (
                  <li key={`${source.url}-${sourceIndex}`}>
                    {isLegifrance(source.url) ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        title={source.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D6] bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#1F5C4B] transition-colors hover:border-[#1F5C4B]/40 hover:bg-[#1F5C4B]/10"
                      >
                        <Landmark className="h-3.5 w-3.5 shrink-0" />
                        Vérifier sur Légifrance
                      </a>
                    ) : (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5C4B] underline decoration-[#1F5C4B]/30 underline-offset-2 transition-colors hover:text-[#C4553B] hover:decoration-[#C4553B]/50"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        {source.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
