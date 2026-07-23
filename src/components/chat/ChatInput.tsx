import { SendHorizontal } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type JSX,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

/**
 * ChatInput — zone de saisie auto-agrandissante.
 * Entrée = envoyer · Maj+Entrée = saut de ligne.
 * Désactivée pendant que l'assistant rédige (prop disabled).
 */

export interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  className?: string;
}

const MAX_TEXTAREA_HEIGHT = 200;

export function ChatInput({
  onSend,
  disabled = false,
  className,
}: ChatInputProps): JSX.Element {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-agrandissement : hauteur = contenu, plafonnée à MAX_TEXTAREA_HEIGHT.
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }, [value]);

  const submit = () => {
    const text = value.trim();
    if (text === "" || disabled) {
      return;
    }
    onSend(text);
    setValue("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  };

  const canSend = value.trim() !== "" && !disabled;

  return (
    <div
      className={cn(
        "flex items-end gap-2 rounded-2xl border border-[#E7E0D6] bg-white p-2 shadow-sm transition-colors focus-within:border-[#1F5C4B]/50",
        className,
      )}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Posez votre question fiscale…"
        disabled={disabled}
        rows={1}
        aria-label="Votre question fiscale"
        className="max-h-[200px] min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-[15px] leading-relaxed text-[#26211B] placeholder:text-[#26211B]/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      />
      <button
        type="button"
        onClick={submit}
        disabled={!canSend}
        aria-label="Envoyer la question"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F5C4B] text-white shadow-sm transition-colors hover:bg-[#1F5C4B]/90 disabled:cursor-not-allowed disabled:bg-[#1F5C4B]/30"
      >
        <SendHorizontal className="h-5 w-5" />
      </button>
    </div>
  );
}
