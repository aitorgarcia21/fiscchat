import {
  BookMarked,
  CircleQuestionMark,
  Info,
  Landmark,
  Menu,
  ShieldCheck,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type JSX,
} from "react";

import type { ChatMessageData } from "@/types/kb";
import { useConversations } from "@/hooks/useConversations";
import { answerChat } from "@/lib/chat/engine";
import {
  loadAudience,
  saveAudience,
  suggestionsForAudience,
  type Audience,
} from "@/lib/chat/audience";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { Sidebar } from "@/components/chat/Sidebar";
import { SuggestionChips } from "@/components/chat/SuggestionChips";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { AudienceToggle } from "@/components/chat/AudienceToggle";
import {
  AboutPanel,
  HelpPanel,
  PrivacyPanel,
  SourcesPanel,
} from "@/components/panels";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { coverageSummaryLine } from "@/data/corpus/currency";

/**
 * App — FiscChat goal v1 : Particulier + Pro, multi-domaines,
 * textes scellés · JP · optimisations · chat multi-tours · 100 % local.
 */

type PanelId = "about" | "sources" | "privacy" | "help";

const PANELS: {
  id: PanelId;
  label: string;
  title: string;
  icon: typeof Info;
  component: () => JSX.Element;
}[] = [
  { id: "about", label: "À propos", title: "À propos de FiscChat", icon: Info, component: AboutPanel },
  { id: "sources", label: "Sources", title: "Les sources officielles", icon: BookMarked, component: SourcesPanel },
  { id: "privacy", label: "Confidentialité", title: "Confidentialité et données", icon: ShieldCheck, component: PrivacyPanel },
  { id: "help", label: "Aide", title: "Guide d'utilisation", icon: CircleQuestionMark, component: HelpPanel },
];

/** Délai de « rédaction » affiché : entre 500 et 900 ms. */
const TYPING_MIN_MS = 500;
const TYPING_SPREAD_MS = 400;

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function App(): JSX.Element {
  const {
    conversations,
    active,
    activeId,
    createConversation,
    selectConversation,
    deleteConversation,
    addMessage,
  } = useConversations();

  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<PanelId | null>(null);
  const [audience, setAudience] = useState<Audience>(() => loadAudience());

  const typingTimeoutRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => suggestionsForAudience(audience), [audience]);

  const handleAudienceChange = (next: Audience) => {
    setAudience(next);
    saveAudience(next);
  };

  const messages = active?.messages ?? [];
  const isEmpty = messages.length === 0;

  // Nettoyage du minuteur à la destruction du composant.
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current !== null) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // Auto-scroll vers le bas à chaque nouveau message, réponse ou changement
  // de conversation.
  useEffect(() => {
    const zone = scrollRef.current;
    if (zone) {
      zone.scrollTop = zone.scrollHeight;
    }
  }, [messages.length, isTyping, activeId]);

  const handleSend = (text: string) => {
    const question = text.trim();
    if (question === "" || isTyping) {
      return;
    }

    const conversationId =
      activeId !== null && conversations.some((c) => c.id === activeId)
        ? activeId
        : createConversation();

    // Snapshot synchrone du fil (l'état React n'est pas encore à jour après addMessage).
    const priorMessages =
      activeId === conversationId && active
        ? active.messages
        : (conversations.find((c) => c.id === conversationId)?.messages ?? []);
    const userMessage: ChatMessageData = {
      id: newId(),
      role: "user",
      content: question,
      timestamp: Date.now(),
    };
    const priorHistory = [...priorMessages, userMessage];

    addMessage(conversationId, userMessage);

    setIsTyping(true);
    const delay = TYPING_MIN_MS + Math.random() * TYPING_SPREAD_MS;
    typingTimeoutRef.current = window.setTimeout(() => {
      const result = answerChat(question, priorHistory, audience);
      const reply: ChatMessageData = {
        id: newId(),
        role: "assistant",
        content: result.content,
        entries: result.entries.length > 0 ? result.entries : undefined,
        timestamp: Date.now(),
      };
      addMessage(conversationId, reply);
      setIsTyping(false);
      typingTimeoutRef.current = null;
    }, delay);
  };

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#FAF7F2] text-[#26211B]">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={selectConversation}
        onNew={createConversation}
        onDelete={deleteConversation}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* En-tête */}
        <header className="flex shrink-0 items-center gap-2 border-b border-[#E7E0D6] bg-white px-3 py-2.5 sm:px-5">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Ouvrir la liste des conversations"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#26211B]/70 transition-colors hover:bg-[#FAF7F2] hover:text-[#1F5C4B] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1F5C4B] text-sm font-bold text-white shadow-sm">
              F
            </div>
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold leading-tight">
                FiscChat
              </p>
              <p className="hidden text-xs leading-tight text-[#26211B]/50 sm:block">
                Particuliers &amp; pros · CGI · BOFiP · JP
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <AudienceToggle value={audience} onChange={handleAudienceChange} />
            <nav
              aria-label="Informations sur l'application"
              className="flex items-center gap-1"
            >
              {PANELS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setOpenPanel(id)}
                  title={label}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-[#26211B]/60 transition-colors hover:bg-[#1F5C4B]/10 hover:text-[#1F5C4B]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* Zone de chat scrollable */}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          {isEmpty ? (
            <div className="mx-auto flex h-full w-full max-w-2xl flex-col items-center justify-center gap-5 px-4 py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F5C4B] text-white shadow-md">
                <Landmark className="h-8 w-8" aria-hidden />
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {audience === "pro"
                    ? "Revue fiscale Pro — ancrée textes & JP"
                    : "Votre assistant fiscalité française"}
                </h1>
                <p className="text-sm leading-relaxed text-[#26211B]/60">
                  {audience === "pro"
                    ? "Règle · textes · jurisprudence · arbitrages de dossier — sans LLM cloud"
                    : "Réponses, optimisations courantes et décisions utiles — 100 % local"}
                </p>
                <p className="text-[11px] text-[#26211B]/40">{coverageSummaryLine()}</p>
              </div>
              <SuggestionChips
                suggestions={suggestions}
                onPick={handleSend}
                className="mt-2 w-full text-left"
              />
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-6">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator />}
            </div>
          )}
        </div>

        {/* Saisie + avertissement, collés en bas */}
        <footer className="shrink-0 border-t border-[#E7E0D6] bg-[#FAF7F2] px-3 pb-3 pt-2.5 sm:px-5">
          <div className="mx-auto w-full max-w-3xl">
            <ChatInput onSend={handleSend} disabled={isTyping} />
            <p className="mt-2 text-center text-xs text-[#26211B]/45">
              Mode {audience === "pro" ? "Professionnel" : "Particulier"} — outil
              d&apos;information (pas un avis signé). Optimisations = arbitrages
              légaux documentés ; JP à lire dans le texte officiel.
            </p>
          </div>
        </footer>
      </div>

      {/* Panneaux d'information en boîtes de dialogue */}
      {PANELS.map(({ id, title, component: PanelComponent }) => (
        <Dialog
          key={id}
          open={openPanel === id}
          onOpenChange={(nextOpen) => {
            if (!nextOpen) {
              setOpenPanel(null);
            }
          }}
        >
          <DialogContent
            className={cn(
              "max-h-[85vh] max-w-3xl gap-0 overflow-y-auto border-[#E7E0D6] bg-[#FAF7F2] p-0 sm:rounded-2xl",
            )}
          >
            <DialogHeader className="sr-only">
              <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <div className="flex justify-center">
              <PanelComponent />
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
