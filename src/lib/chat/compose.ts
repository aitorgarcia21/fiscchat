/**
 * Composition multi-profil (Particulier / Pro).
 * Structure : règle → textes → JP → optimisations → vigilance → relances.
 */

import type { SearchResult } from "@/lib/search";
import {
  statuteAnchorsForThemes,
  type StatuteAnchor,
} from "@/data/corpus/statute-anchors";
import type { CaseLawAnchor } from "@/data/corpus/case-law";
import type { Playbook } from "@/data/corpus/playbooks";
import type { Audience } from "./audience";
import type { ThreadContext } from "./context";

export interface ComposedAnswer {
  content: string;
  confidence: number;
}

function extractLead(answer: string, maxChars: number): string {
  const cleaned = answer
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (cleaned.length <= maxChars) return cleaned;
  const slice = cleaned.slice(0, maxChars);
  const lastBreak = Math.max(slice.lastIndexOf("\n\n"), slice.lastIndexOf("\n"));
  if (lastBreak > maxChars * 0.55) {
    return slice.slice(0, lastBreak).trim() + "\n\n…";
  }
  return slice.trim() + "…";
}

function formatStatuteAnchors(anchors: StatuteAnchor[]): string {
  if (anchors.length === 0) return "";
  const lines = anchors.map((a) => {
    const shortHash = a.sha256.slice(0, 12);
    return `- [${a.label}](${a.url}) — IFG \`${a.ifgId}\` · depuis ${a.validFrom} · \`${shortHash}…\` · *${a.instrument}*`;
  });
  return ["", "### Textes officiels (store scellé)", ...lines].join("\n");
}

function formatCaseLaw(cases: CaseLawAnchor[], audience: Audience): string {
  if (cases.length === 0) return "";
  const title =
    audience === "pro"
      ? "### Jurisprudence (texte scellé à lire)"
      : "### Décisions de justice utiles";
  const lines = cases.map((c) => {
    const hash = c.sha256 ? ` · sha256:${c.sha256.slice(0, 12)}…` : "";
    return `- **${c.label}** — [\`${c.ifgId}\`](${c.url})${hash}\n  - *${audience === "pro" ? "Angle revue" : "Pourquoi c’est cité"} :* ${c.angle}`;
  });
  const footer =
    audience === "pro"
      ? "\n_Ne pas se fier au seul libellé : viser dispositif et visas._"
      : "\n_Le détail du motif est dans le texte officiel de la décision._";
  return ["", title, ...lines, footer].join("\n");
}

function formatPlaybooks(playbooks: Playbook[], audience: Audience): string {
  if (playbooks.length === 0) return "";
  const title =
    audience === "pro"
      ? "### Arbitrages & points de revue"
      : "### Optimisations et choix fréquents";
  const blocks: string[] = ["", title];
  for (const pb of playbooks) {
    blocks.push("", `**${pb.title}**`);
    for (const lever of pb.levers.slice(0, audience === "pro" ? 4 : 3)) {
      blocks.push(`- ${lever}`);
    }
    if (pb.vigilance.length > 0) {
      blocks.push(`- *Vigilance :* ${pb.vigilance[0]}`);
    }
    if (audience === "pro" && pb.proNotes?.length) {
      blocks.push(`- *Pro :* ${pb.proNotes.slice(0, 2).join(" · ")}`);
    }
  }
  blocks.push(
    "",
    audience === "pro"
      ? "_Pistes d’audit — pas un avis signé ni une validation de schéma._"
      : "_Arbitrages **légaux et courants** — un professionnel peut chiffrer votre cas._",
  );
  return blocks.join("\n");
}

function clarifyingQuestion(
  results: SearchResult[],
  userText: string,
  audience: Audience,
  intentKind?: string,
): string | null {
  if (results.length >= 2) {
    const top = results[0].score;
    const second = results[1].score;
    if (top < 0.55 || (second > 0.75 && results[0].entry.id !== results[1].entry.id)) {
      const a = results[0].entry.title;
      const b = results[1].entry.title;
      if (a !== b) return `Souhaitez-vous plutôt **${a}**, ou **${b}** ?`;
    }
  }
  if (intentKind === "optimize" && audience === "pro") {
    if (!/\b(tmi|rni|ca |chiffre|foyer|is\b|ir\b)\b/i.test(userText)) {
      return "Pour prioriser les leviers : **TMI/RNI**, types de revenus, forme (IR/IS), objectif (cash / impôt / transmission).";
    }
  }
  const t = userText.toLowerCase();
  if (
    /\b(bareme|barème|impot|impôt|tranche|tmi)\b/.test(t) &&
    !/\b(202[4-9]|revenus? 202|couple|celib|célib|marie|marié|pacs)\b/.test(t)
  ) {
    return audience === "pro"
      ? "Précisez **période**, **statut du foyer** et **RNI/TMI**."
      : "Pour affiner : **revenus 2025** (imposition 2026) ? **Seul** ou **en couple** ?";
  }
  return null;
}

export interface ComposeOptions {
  domainLabel?: string;
  audience?: Audience;
  playbooks?: Playbook[];
  caseLaw?: CaseLawAnchor[];
  intentKind?: string;
  coverageLine?: string;
}

export function composeAnswer(
  userText: string,
  results: SearchResult[],
  anchors: StatuteAnchor[],
  ctx: ThreadContext,
  options?: ComposeOptions,
): ComposedAnswer {
  const audience: Audience = options?.audience ?? "particulier";
  const domainLabel = options?.domainLabel ?? "fiscalité française";
  const playbooks = options?.playbooks ?? [];
  const caseLaw = options?.caseLaw ?? [];
  const intentKind = options?.intentKind;

  if (results.length === 0) {
    const portal = [
      "",
      "### Où chercher en attendant une fiche dédiée",
      "- [Légifrance — CGI](https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/)",
      "- [Légifrance — LPF](https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069583/)",
      "- [BOFiP-Impôts](https://bofip.impots.gouv.fr)",
      "- [impots.gouv.fr](https://www.impots.gouv.fr)",
    ];
    return {
      confidence: 0,
      content: [
        "Je n’ai pas de **fiche locale** assez proche — mais je peux vous guider.",
        "",
        "**Reformulez avec :** domaine (IR, TVA, IS, patrimoine, contrôle) · période · situation de fait.",
        intentKind === "optimize"
          ? "Pour une optimisation : indiquez aussi TMI / forme juridique / type de revenus."
          : intentKind === "caselaw"
            ? "Pour de la JP : précisez l’article CGI/LPF ou le mécanisme litigieux."
            : "Ex. : « franchise TVA artisan 2026 », « délai de reprise revenus fonciers », « donation enfant abattement ».",
        ctx.lastTopics.length > 0
          ? `\nDernier sujet du fil : *${ctx.lastTopics[0]}*.`
          : "",
        formatStatuteAnchors(anchors.length ? anchors : statuteFallbackFromText(userText)),
        formatCaseLaw(caseLaw, audience),
        formatPlaybooks(playbooks, audience),
        ...portal,
        "",
        options?.coverageLine ? `_${options.coverageLine}_` : "",
        "",
        "_Outil d’information — ne remplace pas un conseil fiscal personnalisé._",
      ]
        .filter(Boolean)
        .join("\n")
        .replace(/\n{3,}/g, "\n\n"),
    };
  }

  const best = results[0];
  const confidence = best.score;
  const maxLead = audience === "pro" ? 1300 : 950;
  const lead = extractLead(best.entry.answer, maxLead);
  const clarify = clarifyingQuestion(results, userText, audience, intentKind);

  const relatedTitles = results
    .slice(1, 3)
    .map((r) => r.entry.title)
    .filter((t) => t && t !== best.entry.title);

  const intro =
    audience === "pro"
      ? confidence >= 0.35
        ? `**${domainLabel}** — *${best.entry.title}* · profil **Professionnel**${intentKind ? ` · intent \`${intentKind}\`` : ""} :`
        : `**Éléments proches** (confiance modérée) · **Pro** :`
      : confidence >= 0.35
        ? `Voici ce qui s’applique (*${best.entry.title}*) — mode **Particulier** :`
        : `Éléments les **plus proches** de votre question :`;

  const parts: string[] = [
    intro,
    "",
    lead,
    formatStatuteAnchors(anchors),
    formatCaseLaw(caseLaw, audience),
    formatPlaybooks(playbooks, audience),
  ];

  if (clarify) parts.push("", `**Pour mieux cibler :** ${clarify}`);

  const followUps = [
    relatedTitles.length
      ? `Sujets proches : ${relatedTitles.map((t) => `**${t}**`).join(" · ")}.`
      : "",
    audience === "pro"
      ? "Relances : « points de contrôle », « JP applicable », « arbitrages », « risque LPF »."
      : "Relances : « et pour un couple ? », « quelles optimisations ? », « y a-t-il de la JP ? ».",
  ].filter(Boolean);

  parts.push("", "### Continuer", ...followUps.map((f) => `- ${f}`));

  if (options?.coverageLine) {
    parts.push("", `_${options.coverageLine}_`);
  }

  parts.push(
    "",
    audience === "pro"
      ? "_Information documentaire Pro — pas un avis signé. Vérifiez textes + JP en vigueur._"
      : "_Outil d’information — ne remplace pas un conseiller. Vérifiez les sources officielles._",
  );

  return {
    confidence,
    content: parts.join("\n").replace(/\n{3,}/g, "\n\n"),
  };
}

/** Ancres minimales si hors KB mais mots-clés textes connus. */
function statuteFallbackFromText(userText: string): StatuteAnchor[] {
  return statuteAnchorsForThemes([userText], 3);
}
