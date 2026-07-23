import type { JSX } from "react";
import { Briefcase, User } from "lucide-react";

import type { Audience } from "@/lib/chat/audience";
import { AUDIENCE_HINT, AUDIENCE_LABEL } from "@/lib/chat/audience";
import { cn } from "@/lib/utils";

export interface AudienceToggleProps {
  value: Audience;
  onChange: (next: Audience) => void;
  className?: string;
}

/**
 * Sélecteur Particulier / Professionnel (persistant côté App).
 */
export function AudienceToggle({
  value,
  onChange,
  className,
}: AudienceToggleProps): JSX.Element {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border border-[#E7E0D6] bg-white p-0.5 shadow-sm",
        className,
      )}
      role="group"
      aria-label="Profil utilisateur"
    >
      {(
        [
          { id: "particulier" as const, icon: User },
          { id: "pro" as const, icon: Briefcase },
        ] as const
      ).map(({ id, icon: Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            title={AUDIENCE_HINT[id]}
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={cn(
              "flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3",
              active
                ? "bg-[#1F5C4B] text-white shadow-sm"
                : "text-[#26211B]/55 hover:bg-[#FAF7F2] hover:text-[#1F5C4B]",
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="hidden sm:inline">{AUDIENCE_LABEL[id]}</span>
            <span className="sm:hidden">{id === "pro" ? "Pro" : "Part."}</span>
          </button>
        );
      })}
    </div>
  );
}
