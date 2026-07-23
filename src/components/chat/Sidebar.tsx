import { MessageSquare, Plus, ShieldCheck, Trash2 } from "lucide-react";
import type { JSX } from "react";

import type { Conversation } from "@/hooks/useConversations";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/**
 * Sidebar — navigation des conversations.
 * Bureau : panneau fixe de 280 px, fond blanc, bordure droite.
 * Mobile : drawer latéral (Sheet shadcn) piloté par les props open/onClose.
 */

export interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  /** Mobile uniquement : drawer ouvert. */
  open?: boolean;
  /** Mobile uniquement : demande de fermeture du drawer. */
  onClose?: () => void;
  className?: string;
}

interface SidebarBodyProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

function SidebarBody({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
}: SidebarBodyProps): JSX.Element {
  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center gap-2.5 border-b border-[#E7E0D6] px-4 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F5C4B] text-lg font-bold text-white shadow-sm">
          F
        </div>
        <div>
          <p className="text-[15px] font-semibold leading-tight text-[#26211B]">
            FiscChat
          </p>
          <p className="text-xs leading-tight text-[#26211B]/50">
            Fiscalité française
          </p>
        </div>
      </div>

      <div className="px-3 pt-3">
        <Button
          type="button"
          onClick={onNew}
          className="w-full justify-start gap-2 bg-[#1F5C4B] text-white shadow-sm hover:bg-[#1F5C4B]/90"
        >
          <Plus className="h-4 w-4" />
          Nouvelle conversation
        </Button>
      </div>

      <nav aria-label="Historique des conversations" className="flex-1 overflow-y-auto px-3 py-3">
        {conversations.length === 0 ? (
          <p className="px-2 py-6 text-center text-xs text-[#26211B]/45">
            Aucune conversation pour le moment.
          </p>
        ) : (
          <ul className="flex flex-col gap-1">
            {conversations.map((conversation) => {
              const isActive = conversation.id === activeId;
              return (
                <li key={conversation.id}>
                  <div
                    className={cn(
                      "group flex items-center gap-1 rounded-xl px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-[#1F5C4B]/10 font-medium text-[#1F5C4B]"
                        : "text-[#26211B]/75 hover:bg-[#FAF7F2]",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => onSelect(conversation.id)}
                      aria-current={isActive ? "page" : undefined}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
                      <span className="truncate">{conversation.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(conversation.id)}
                      aria-label={`Supprimer la conversation « ${conversation.title} »`}
                      className="shrink-0 rounded-md p-1 text-[#C4553B] opacity-0 transition-opacity hover:bg-[#C4553B]/10 focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </nav>

      <div className="border-t border-[#E7E0D6] px-4 py-3">
        <p className="flex items-center gap-2 text-xs text-[#26211B]/55">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#1F5C4B]" />
          100% local — aucune donnée transmise
        </p>
      </div>
    </div>
  );
}

export function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  open,
  onClose,
  className,
}: SidebarProps): JSX.Element {
  // Sur mobile, toute action (sélection, nouvelle conversation) ferme le drawer.
  const handleSelectMobile = (id: string) => {
    onSelect(id);
    onClose?.();
  };
  const handleNewMobile = () => {
    onNew();
    onClose?.();
  };

  return (
    <>
      <aside
        className={cn(
          "hidden h-full w-[280px] shrink-0 border-r border-[#E7E0D6] md:block",
          className,
        )}
      >
        <SidebarBody
          conversations={conversations}
          activeId={activeId}
          onSelect={onSelect}
          onNew={onNew}
          onDelete={onDelete}
        />
      </aside>

      <Sheet
        open={open ?? false}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            onClose?.();
          }
        }}
      >
        <SheetContent
          side="left"
          className="w-[280px] border-r border-[#E7E0D6] bg-white p-0 sm:max-w-[280px]"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Conversations</SheetTitle>
          </SheetHeader>
          <SidebarBody
            conversations={conversations}
            activeId={activeId}
            onSelect={handleSelectMobile}
            onNew={handleNewMobile}
            onDelete={onDelete}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
