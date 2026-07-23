/**
 * Détection d’intention + domaines (sans LLM).
 */

import type { ChatIntent, CorpusDomain } from "@/types/corpus";

const DOMAIN_PATTERNS: { domain: CorpusDomain; re: RegExp }[] = [
  { domain: "ir", re: /\b(ir\b|imp[oô]t sur le revenu|bar[eè]me|d[eé]cote|quotient|frais r[eé]els|tmi|ric i|cr[eé]dit d['’]imp[oô]t|2042|pas\b|pr[eé]l[eè]vement [aà] la source|salaire|pension)\b/i },
  { domain: "tva", re: /\b(tva|franchise( en base)?|assujetti|taux (r[eé]duit|normal|interm[eé]diaire)|autoliquidation|293\s*b|facture|ca3|d[eé]duction de tva)\b/i },
  { domain: "is", re: /\b(imp[oô]t sur les soci[eé]t[eé]s|\bis\b|taux is|int[eé]gration fiscale|l[eé]gal|sarl|sas|r[eé]sultat fiscal)\b/i },
  { domain: "patrimoine", re: /\b(ifi|donation|succession|plus[- ]value|immobilier|d[eé]membrement|nue[- ]propri[eé]t[eé]|usufruit|pinel|foncier|lmnp|meubl[eé])\b/i },
  { domain: "controle", re: /\b(contr[oô]le fiscal|v[eé]rification|reprise|p[eé]nalit[eé]|majoration|lpf|proposition de rectification|rescrit|recours)\b/i },
  { domain: "bofip", re: /\b(bofip|doctrine|boi-|opposabilit[eé]|rescrit)\b/i },
  { domain: "procedure", re: /\b(d[eé]claration|calendrier|d[eé]lai|retard|paiement|mensualisation|espace particulier)\b/i },
];

/** Salutations / politesse pure (pas une question fiscale). */
const GREETING_RE =
  /^(bonjour|bonsoir|salut|hello|hi|hey|coucou|yo|bonne\s+(journ[eé]e|soir[eé]e|nuit)|hello\s+fiscchat|salut\s+fiscchat)[\s!?.…,;:]*$/i;

const THANKS_RE =
  /^(merci(\s+beaucoup)?|thanks|thank\s+you|nickel|parfait|super|top|ok|d['’]accord|a\+|à\+|au\s+revoir|bye|ciao)[\s!?.…,;:]*$/i;

const META_RE =
  /^(qui\s+es[- ]tu|c['’]est\s+quoi|que\s+peux[- ]tu|comment\s+[cç]a\s+marche|aide|help|pr[eé]sente[- ]toi)[\s!?.…]*$/i;

export function detectIntent(text: string): ChatIntent {
  const t = text.trim();

  // Politesse en premier — avant tout matching fiscal.
  if (t.length > 0 && t.length < 80) {
    if (GREETING_RE.test(t) || /^(bonjour|bonsoir|salut)\b/i.test(t) && t.length < 40 && !/\b(imp[oô]t|tva|tmi|bar[eè]me|d[eé]claration|is\b)\b/i.test(t)) {
      // « Bonjour » seul ou « Bonjour ! » / « Bonjour FiscChat »
      if (!/\b(imp[oô]t|tva|tmi|bar[eè]me|d[eé]claration|donation|contr[oô]le|franchise|is\b|ir\b)\b/i.test(t)) {
        return { kind: "greeting", domains: ["transversal"] };
      }
    }
    if (THANKS_RE.test(t)) {
      return { kind: "thanks", domains: ["transversal"] };
    }
    if (META_RE.test(t)) {
      return { kind: "meta", domains: ["transversal"] };
    }
  }

  const domains: CorpusDomain[] = [];
  for (const { domain, re } of DOMAIN_PATTERNS) {
    if (re.test(t) && !domains.includes(domain)) domains.push(domain);
  }
  if (domains.length === 0) domains.push("transversal");

  let kind: ChatIntent["kind"] = "general";
  if (/\b(optimis|d[eé]fiscal|levier|r[eé]duire|moins d['’]?imp[oô]t|arbitrage|astuce|que choisir|vaut[- ]il mieux)\b/i.test(t)) {
    kind = "optimize";
  } else if (/\b(jurisprudence|\bjp\b|conseil d['’][eé]tat|cassation|arr[eê]t|contentieux|d[eé]cision)\b/i.test(t)) {
    kind = "caselaw";
  } else if (/\b(comparer|diff[eé]rence|vs\b|ou bien|plut[oô]t)\b/i.test(t)) {
    kind = "compare";
  } else if (/\b(d[eé]lai|quand|calendrier|date limite|prescription|reprise)\b/i.test(t)) {
    kind = "deadline";
  } else if (/\b(proc[eé]dure|contr[oô]le|recours|r[eé]clamation|p[eé]nalit)\b/i.test(t)) {
    kind = "procedure";
  } else if (/\b(comment|quel|quelle|combien|est[- ]ce que|puis[- ]je|dois[- ]je)\b/i.test(t)) {
    kind = "rule";
  }

  const audienceHint = /\b(client|dossier|tmi|rni|mission|expert[- ]comptable|avocat|revue)\b/i.test(t)
    ? ("pro" as const)
    : undefined;

  return { kind, domains, audienceHint };
}

/** Mots à injecter dans la requête selon l’intention. */
export function intentQueryBoost(intent: ChatIntent): string {
  switch (intent.kind) {
    case "optimize":
      return "option régime plafond crédit réduction abattement arbitrage";
    case "caselaw":
      return "jurisprudence contentieux décision conseil d'état";
    case "procedure":
    case "deadline":
      return "délai déclaration contrôle pénalités reprise LPF";
    case "compare":
      return "différence régime option choix";
    default:
      return "";
  }
}
