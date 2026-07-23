import { useCallback, useEffect, useMemo, useState } from "react";

import type { ChatMessageData } from "@/types/kb";

/**
 * useConversations — gestion des conversations FiscChat, persistées en
 * localStorage sous la clé « fiscchat-conversations-v1 » (100% local,
 * aucune donnée transmise).
 *
 * Hypothèse de contrat sur ChatMessageData (fichier @/types/kb, agent
 * Dev_Recherche) : champs `role` ("user" | "assistant") et `content` (string).
 */

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessageData[];
  updatedAt: number;
}

export interface UseConversationsResult {
  /** Conversations triées par updatedAt décroissant (plus récente en tête). */
  conversations: Conversation[];
  /** Conversation active (null si aucune). */
  active: Conversation | null;
  activeId: string | null;
  /** Crée une conversation vide, la sélectionne et retourne son id. */
  createConversation: () => string;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  /**
   * Ajoute un message à la conversation indiquée et met à jour updatedAt.
   * Le titre est automatiquement fixé aux 40 premiers caractères du premier
   * message utilisateur tant que la conversation porte le titre par défaut.
   */
  addMessage: (conversationId: string, message: ChatMessageData) => void;
  /** Supprime toutes les conversations et désélectionne. */
  clearAll: () => void;
}

const STORAGE_KEY = "fiscchat-conversations-v1";
const DEFAULT_TITLE = "Nouvelle conversation";
const TITLE_MAX_LENGTH = 40;

interface StoredState {
  conversations: Conversation[];
  activeId: string | null;
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `conv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadStoredState(): StoredState {
  if (typeof window === "undefined") {
    return { conversations: [], activeId: null };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { conversations: [], activeId: null };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const conversations = Array.isArray(parsed.conversations)
      ? (parsed.conversations as Conversation[])
      : [];
    const activeId =
      typeof parsed.activeId === "string" &&
      conversations.some((conversation) => conversation.id === parsed.activeId)
        ? parsed.activeId
        : (conversations[0]?.id ?? null);
    return { conversations, activeId };
  } catch {
    // Données corrompues ou stockage indisponible : on repart à zéro.
    return { conversations: [], activeId: null };
  }
}

function buildTitle(content: string): string {
  const cleaned = content.trim().replace(/\s+/g, " ");
  if (cleaned.length === 0) {
    return DEFAULT_TITLE;
  }
  if (cleaned.length <= TITLE_MAX_LENGTH) {
    return cleaned;
  }
  return `${cleaned.slice(0, TITLE_MAX_LENGTH).trimEnd()}…`;
}

export function useConversations(): UseConversationsResult {
  const [state, setState] = useState<StoredState>(loadStoredState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Quota dépassé ou navigation privée : la persistance est perdue, pas l'UI.
    }
  }, [state]);

  const createConversation = useCallback((): string => {
    const id = createId();
    const conversation: Conversation = {
      id,
      title: DEFAULT_TITLE,
      messages: [],
      updatedAt: Date.now(),
    };
    setState((previous) => ({
      conversations: [conversation, ...previous.conversations],
      activeId: id,
    }));
    return id;
  }, []);

  const selectConversation = useCallback((id: string) => {
    setState((previous) =>
      previous.conversations.some((conversation) => conversation.id === id)
        ? { ...previous, activeId: id }
        : previous,
    );
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setState((previous) => {
      const conversations = previous.conversations.filter(
        (conversation) => conversation.id !== id,
      );
      const activeId =
        previous.activeId === id ? (conversations[0]?.id ?? null) : previous.activeId;
      return { conversations, activeId };
    });
  }, []);

  const addMessage = useCallback((conversationId: string, message: ChatMessageData) => {
    setState((previous) => ({
      ...previous,
      conversations: previous.conversations.map((conversation) => {
        if (conversation.id !== conversationId) {
          return conversation;
        }
        const isFirstUserMessage =
          message.role === "user" &&
          !conversation.messages.some((existing) => existing.role === "user");
        return {
          ...conversation,
          title:
            isFirstUserMessage && conversation.title === DEFAULT_TITLE
              ? buildTitle(message.content)
              : conversation.title,
          messages: [...conversation.messages, message],
          updatedAt: Date.now(),
        };
      }),
    }));
  }, []);

  const clearAll = useCallback(() => {
    setState({ conversations: [], activeId: null });
  }, []);

  const conversations = useMemo(
    () => [...state.conversations].sort((a, b) => b.updatedAt - a.updatedAt),
    [state.conversations],
  );

  const active = useMemo(
    () => conversations.find((conversation) => conversation.id === state.activeId) ?? null,
    [conversations, state.activeId],
  );

  return {
    conversations,
    active,
    activeId: state.activeId,
    createConversation,
    selectConversation,
    deleteConversation,
    addMessage,
    clearAll,
  };
}
