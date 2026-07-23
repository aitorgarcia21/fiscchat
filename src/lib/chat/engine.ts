/**
 * Moteur FiscChat v1 « goal » — multi-domaines, Particulier / Pro.
 *
 * Pipeline : intent → retrieve (KB TF-IDF) → ancres CGI/LPF → JP → playbooks → compose.
 * 100 % client, aucun LLM cloud.
 */

import type { ChatMessageData, AttachedEntry } from "@/types/kb";
import { searchKb } from "@/lib/search";
import {
  statuteAnchorsForKbIds,
  statuteAnchorsForThemes,
  type StatuteAnchor,
} from "@/data/corpus/statute-anchors";
import {
  caseLawForKbIds,
  caseLawForThemes,
  type CaseLawAnchor,
} from "@/data/corpus/case-law";
import { playbooksFor } from "@/data/corpus/playbooks";
import { coverageSummaryLine } from "@/data/corpus/currency";
import type { Audience } from "./audience";
import { suggestionsForAudience } from "./audience";
import { buildThreadContext, expandQuery } from "./context";
import { composeAnswer } from "./compose";
import { detectIntent, intentQueryBoost } from "./intent";

export interface ChatEngineResult {
  content: string;
  entries: AttachedEntry[];
  anchors: StatuteAnchor[];
  caseLaw: CaseLawAnchor[];
  confidence: number;
  expandedQuery: string;
  domainFocus: "ir" | "mixed" | "none";
  audience: Audience;
  intentKind: string;
}

function mergeHits(
  primary: ReturnType<typeof searchKb>,
  secondary: ReturnType<typeof searchKb>,
  limit: number,
) {
  const byId = new Map<string, (typeof primary)[0]>();
  for (const hit of primary) byId.set(hit.entry.id, hit);
  for (const hit of secondary) {
    const prev = byId.get(hit.entry.id);
    if (!prev || hit.score > prev.score) {
      byId.set(hit.entry.id, prev ? hit : { ...hit, score: hit.score * 0.92 });
    }
  }
  return [...byId.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function domainBoost(query: string, domains: string[]): string {
  const map: Record<string, string> = {
    ir: "impôt sur le revenu barème",
    tva: "TVA taxe valeur ajoutée",
    is: "impôt sur les sociétés IS",
    patrimoine: "donation succession IFI patrimoine",
    controle: "contrôle fiscal LPF pénalités",
    bofip: "BOFiP doctrine",
    procedure: "déclaration délai",
  };
  const extra = domains.map((d) => map[d] ?? "").filter(Boolean).join(" ");
  return extra ? `${query} ${extra}` : query;
}

function emptyResult(
  content: string,
  audience: Audience,
  intentKind: string,
  expandedQuery: string,
): ChatEngineResult {
  return {
    content,
    entries: [],
    anchors: [],
    caseLaw: [],
    confidence: 1,
    expandedQuery,
    domainFocus: "none",
    audience,
    intentKind,
  };
}

function composeGreeting(audience: Audience): string {
  const tips = suggestionsForAudience(audience).slice(0, 4);
  const mode =
    audience === "pro"
      ? "mode **Professionnel** (revue de dossier : textes · JP · arbitrages)"
      : "mode **Particulier** (réponses claires + optimisations courantes)";
  const lines = [
    "Bonjour — bienvenue sur **FiscChat**, assistant d’information sur la fiscalité française.",
    "",
    `Vous êtes en ${mode}. Basculez le profil en haut à droite si besoin.`,
    "",
    "Posez votre question en langage naturel, par exemple :",
    ...tips.map((t) => `- *${t.question}*`),
    "",
    "Vous pouvez aussi demander : « quelles optimisations ? », « y a-t-il de la JP ? », « points de contrôle ».",
    "",
    "_Outil d’information — ne remplace pas un conseil fiscal personnalisé._",
  ];
  return lines.join("\n");
}

function composeThanks(audience: Audience): string {
  return [
    "Avec plaisir.",
    "",
    audience === "pro"
      ? "Pour la suite : un autre point de revue, un article CGI/LPF, ou une question de procédure ?"
      : "N’hésitez pas si vous avez une autre question (barème, crédit d’impôt, TVA, donation…).",
    "",
    "_Pensez à vérifier les sources officielles pour votre situation._",
  ].join("\n");
}

function composeMeta(audience: Audience): string {
  return [
    "Je suis **FiscChat** : un chat fiscal **100 % local** (pas de LLM cloud).",
    "",
    "Je m’appuie sur :",
    "- des **fiches** multi-domaines (IR, IS, TVA, patrimoine, contrôle, BOFiP) ;",
    "- des **textes scellés** CGI/LPF (identifiants IFG + empreintes) ;",
    "- de la **jurisprudence** (ECLI) quand elle est indexée ;",
    "- des **playbooks d’arbitrages** légaux fréquents.",
    "",
    audience === "pro"
      ? "En mode Pro, les réponses sont structurées pour une revue de dossier."
      : "En mode Particulier, j’explique simplement et je propose des choix courants.",
    "",
    "Essayez par ex. : « barème IR 2026 », « frais réels ou 10 % », « délai de reprise ».",
  ].join("\n");
}

export function answerChat(
  userText: string,
  history: ChatMessageData[] = [],
  audience: Audience = "particulier",
): ChatEngineResult {
  const ctx = buildThreadContext(history);
  const intent = detectIntent(userText);
  const effectiveAudience = audience;

  // Salutations / mercis / méta — ne pas lancer une recherche fiscale vide.
  if (intent.kind === "greeting") {
    return emptyResult(composeGreeting(effectiveAudience), effectiveAudience, "greeting", userText);
  }
  if (intent.kind === "thanks") {
    return emptyResult(composeThanks(effectiveAudience), effectiveAudience, "thanks", userText);
  }
  if (intent.kind === "meta") {
    return emptyResult(composeMeta(effectiveAudience), effectiveAudience, "meta", userText);
  }

  const expandedQuery = expandQuery(userText, ctx);
  const boost = intentQueryBoost(intent);
  const q1 = domainBoost(
    `${userText} ${boost}`.trim(),
    intent.domains.filter((d) => d !== "transversal"),
  );

  const direct = searchKb(q1, 10);
  const contextual =
    expandedQuery !== userText.trim()
      ? searchKb(`${expandedQuery} ${boost}`, 8)
      : [];
  let finalResults = mergeHits(direct, contextual, 8);

  // Bonus de domaine si l’intent est clair (évite CFE/IS en tête sur une question TVA).
  const prefer = intent.domains.filter((d) => d !== "transversal");
  if (prefer.length > 0) {
    const labelOf: Record<string, string[]> = {
      ir: ["impôt sur le revenu", "revenu"],
      tva: ["tva"],
      is: ["impôt sur les sociétés", "sociétés", "is &"],
      patrimoine: ["patrimoine", "ifi", "donation", "succession"],
      controle: ["contrôle", "controle", "procédure", "procedure"],
      bofip: ["bofip", "doctrine"],
      procedure: ["procédure", "calendrier", "déclaration"],
    };
    finalResults = [...finalResults]
      .map((hit) => {
        const id = hit.entry.id.toLowerCase();
        const dom = (hit.domain || "").toLowerCase();
        let bonus = 0;
        for (const d of prefer) {
          // Préfixe d’id strict (tva-…, ir-…) — pas un sous-mot (is-tva-…).
          if (id.startsWith(`${d}-`)) bonus = Math.max(bonus, 0.25);
          for (const lab of labelOf[d] ?? [d]) {
            if (dom.includes(lab)) bonus = Math.max(bonus, 0.22);
          }
          if (d === "controle" && /^(types-controle|deroulement|delais-reprise|majorations|rescrits)/.test(id)) {
            bonus = Math.max(bonus, 0.22);
          }
          if (
            d === "patrimoine" &&
            /^(donation|succession|ifi|plus-value|demembrement|lmnp|assurance)/.test(id)
          ) {
            bonus = Math.max(bonus, 0.22);
          }
        }
        // Malus léger si id d’un autre impôt alors qu’on a un domaine clair.
        if (prefer.includes("tva") && id.startsWith("is-")) bonus -= 0.12;
        if (prefer.includes("ir") && (id.startsWith("tva-") || id.startsWith("is-"))) bonus -= 0.08;
        return { ...hit, score: Math.max(0, hit.score + bonus) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  } else {
    finalResults = finalResults.slice(0, 4);
  }

  if (finalResults.length === 0 && ctx.keywords.length > 0) {
    finalResults = searchKb(
      `${userText} ${ctx.keywords.slice(0, 12).join(" ")}`,
      4,
    );
  }

  const followUpJp = intent.kind === "caselaw" || /\b(jp|jurisprudence)\b/i.test(userText);
  const followUpOpt = intent.kind === "optimize";
  if ((followUpJp || followUpOpt) && ctx.lastKbIds.length > 0) {
    const seeded = searchKb(
      `${userText} ${ctx.lastTopics.join(" ")} ${ctx.keywords.slice(0, 8).join(" ")}`,
      4,
    );
    finalResults = mergeHits(seeded, finalResults, 4);
  }

  const kbIds = [
    ...finalResults.map((r) => r.entry.id),
    ...((followUpJp || followUpOpt) ? ctx.lastKbIds : []),
  ];
  const uniqueKbIds = [...new Set(kbIds)];

  const themeBag = [
    userText,
    ...intent.domains,
    ...ctx.keywords.slice(0, 8),
    ...finalResults.flatMap((r) => r.entry.keywords?.slice(0, 4) ?? []),
  ];

  let anchors = statuteAnchorsForKbIds(uniqueKbIds);
  if (anchors.length < 2) {
    const more = statuteAnchorsForThemes(themeBag, 4);
    const seen = new Set(anchors.map((a) => a.ifgId));
    for (const a of more) {
      if (!seen.has(a.ifgId)) {
        anchors.push(a);
        seen.add(a.ifgId);
      }
    }
  }

  let caseLaw = caseLawForKbIds(
    uniqueKbIds,
    effectiveAudience === "pro" || followUpJp ? 4 : 2,
  );
  if (caseLaw.length === 0 || followUpJp) {
    const more = caseLawForThemes(themeBag, 3);
    const seen = new Set(caseLaw.map((c) => c.ifgId));
    for (const c of more) {
      if (!seen.has(c.ifgId)) {
        caseLaw.push(c);
        seen.add(c.ifgId);
      }
    }
    caseLaw = caseLaw.slice(0, effectiveAudience === "pro" ? 4 : 2);
  }

  // Intent optimise → toujours tenter des playbooks.
  const playbooks = playbooksFor(
    uniqueKbIds,
    effectiveAudience,
    effectiveAudience === "pro" || followUpOpt ? 3 : 2,
    themeBag,
  );

  const domainLabel =
    finalResults[0]?.domain ||
    (intent.domains[0] === "transversal"
      ? effectiveAudience === "pro"
        ? "Fiscalité FR (revue Pro)"
        : "Fiscalité française"
      : intent.domains[0].toUpperCase());

  const { content, confidence } = composeAnswer(
    userText,
    finalResults,
    anchors,
    ctx,
    {
      domainLabel,
      audience: effectiveAudience,
      playbooks,
      caseLaw,
      intentKind: intent.kind,
      coverageLine: coverageSummaryLine(),
    },
  );

  const entries: AttachedEntry[] = finalResults.map((r) => ({
    entry: r.entry,
    domain: r.domain,
  }));

  const domainFocus: ChatEngineResult["domainFocus"] =
    finalResults.length === 0
      ? "none"
      : finalResults.every((r) => r.entry.id.startsWith("ir-"))
        ? "ir"
        : "mixed";

  return {
    content,
    entries,
    anchors,
    caseLaw,
    confidence,
    expandedQuery: q1,
    domainFocus,
    audience: effectiveAudience,
    intentKind: intent.kind,
  };
}
