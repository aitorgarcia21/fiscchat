/**
 * Types corpus FiscChat — source de vérité structurale.
 */

import type { Audience } from "@/lib/chat/audience";

export type CorpusDomain =
  | "ir"
  | "is"
  | "tva"
  | "patrimoine"
  | "controle"
  | "bofip"
  | "procedure"
  | "transversal";

export type AnchorKind = "statute" | "case_law" | "doctrine" | "form";

export interface StatuteAnchor {
  ifgId: string;
  label: string;
  domain: CorpusDomain;
  themes: string[];
  kbIds?: string[];
  sha256: string;
  validFrom: string;
  verifiedAt: string;
  url: string;
  instrument: "CGI" | "LPF" | "other";
}

export interface CoverageSnapshot {
  verifiedAt: string;
  kbEntries: number;
  statuteAnchors: number;
  caseLawAnchors: number;
  playbooks: number;
  cgiArticlesIndexedInStore: number;
  instruments: { id: string; label: string; articles?: number }[];
  recentCgiChanges: {
    type: string;
    id: string;
    effectiveFrom: string;
    sha256: string;
    url: string;
  }[];
  goal: string;
  honesty: string;
}

export interface ChatIntent {
  kind:
    | "greeting"
    | "thanks"
    | "meta"
    | "rule"
    | "optimize"
    | "caselaw"
    | "procedure"
    | "compare"
    | "deadline"
    | "general";
  domains: CorpusDomain[];
  audienceHint?: Audience;
}
