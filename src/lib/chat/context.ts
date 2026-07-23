/**
 * Mémoire de conversation légère (100 % client).
 * Sert à résoudre les relances (« et pour un couple ? », « et la décote ? »)
 * sans LLM cloud.
 */

import type { ChatMessageData } from "@/types/kb";

export interface ThreadContext {
  /** Derniers thèmes / titres de fiches évoqués. */
  lastTopics: string[];
  /** Ids des dernières fiches KB utilisées. */
  lastKbIds: string[];
  /** Mots-clés accumulés du fil (pour enrichir la requête). */
  keywords: string[];
  /** Dernière question utilisateur. */
  lastUserQuestion: string | null;
}

const FOLLOW_UP_HINTS =
  /^(et |mais |donc |alors |ok |d['']accord |pour |si |dans le cas |en cas |chez |quand |comment |combien |quel|quelle|quels|quelles|c['']est |ca |ça |le |la |les |un |une )/i;

const SHORT_FOLLOW_UP_MAX = 80;

/**
 * Détecte une relance courte qui dépend du contexte précédent.
 */
export function isFollowUp(text: string): boolean {
  const t = text.trim();
  if (t.length === 0) return false;
  if (t.length <= SHORT_FOLLOW_UP_MAX && FOLLOW_UP_HINTS.test(t)) return true;
  // Pronoms / références implicites
  if (
    /\b(et (pour|la|le|les|si|dans|en cas)|pareil|idem|aussi|sinon|plutot|plutôt|concretement|concrètement)\b/i.test(
      t,
    )
  ) {
    return true;
  }
  return false;
}

/**
 * Reconstruit un contexte de fil à partir de l'historique des messages.
 */
export function buildThreadContext(history: ChatMessageData[]): ThreadContext {
  const lastTopics: string[] = [];
  const lastKbIds: string[] = [];
  const keywords: string[] = [];
  let lastUserQuestion: string | null = null;

  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (m.role === "user" && lastUserQuestion === null) {
      lastUserQuestion = m.content;
    }
    if (m.role === "assistant" && m.entries) {
      for (const { entry } of m.entries) {
        if (entry?.id && !lastKbIds.includes(entry.id)) {
          lastKbIds.push(entry.id);
        }
        if (entry?.title && !lastTopics.includes(entry.title)) {
          lastTopics.push(entry.title);
        }
        if (Array.isArray(entry?.keywords)) {
          for (const k of entry.keywords.slice(0, 6)) {
            if (k && !keywords.includes(k)) keywords.push(k);
          }
        }
      }
      if (lastKbIds.length >= 4) break;
    }
  }

  return {
    lastTopics: lastTopics.slice(0, 4),
    lastKbIds: lastKbIds.slice(0, 6),
    keywords: keywords.slice(0, 20),
    lastUserQuestion,
  };
}

/**
 * Enrichit la requête utilisateur avec le contexte du fil si c'est une relance.
 */
export function expandQuery(userText: string, ctx: ThreadContext): string {
  const raw = userText.trim();
  if (!isFollowUp(raw) || ctx.lastTopics.length === 0) {
    return raw;
  }
  const topicHint = ctx.lastTopics.slice(0, 2).join(" ; ");
  const kwHint = ctx.keywords.slice(0, 8).join(" ");
  return `${raw} — contexte : ${topicHint} ${kwHint}`.trim();
}
