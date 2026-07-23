import {
  Landmark,
  MessageSquareText,
  Search,
  WifiOff,
  Wallet,
  UserX,
  Briefcase,
  Scale,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { coverageSummaryLine } from "@/data/corpus/currency";

const highlights = [
  {
    icon: MessageSquareText,
    title: "Vrai chat multi-tours",
    text: "Relances, mémoire de fil, réponses structurées — pas un simple moteur de FAQ.",
  },
  {
    icon: Briefcase,
    title: "Particulier & Pro",
    text: "Deux profils : pédagogie côté particulier, revue de dossier (textes · JP · arbitrages) côté pro.",
  },
  {
    icon: Scale,
    title: "Textes + JP + optimisations",
    text: "Ancres CGI/LPF scellées (IFG), décisions ECLI, playbooks d’arbitrages légaux fréquents.",
  },
  {
    icon: Search,
    title: "Sans LLM cloud",
    text: "Recherche locale + composition ancrée. Aucune question envoyée à une API d’IA.",
  },
  {
    icon: WifiOff,
    title: "Hors-ligne après chargement",
    text: "PWA : une fois chargé, le chat fonctionne sans réseau.",
  },
  {
    icon: Wallet,
    title: "Gratuit, sans compte",
    text: "Pas d’abonnement, pas d’e-mail, conversations en localStorage uniquement.",
  },
];

export function AboutPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <Landmark className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">À propos de FiscChat</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            Assistant fiscalité française pour <strong>particuliers</strong> et{" "}
            <strong>professionnels</strong>.
          </p>
        </div>
      </header>

      <p className="text-sm leading-relaxed">
        FiscChat vise à répondre aux questions fiscales FR en s’appuyant sur le{" "}
        <strong>CGI</strong>, le <strong>LPF</strong>, la doctrine et la{" "}
        <strong>jurisprudence</strong> (ancres scellées), et à proposer des{" "}
        <strong>optimisations / arbitrages</strong> déjà documentés — sans inventer de règle ni
        de holding JP.
      </p>

      <p className="rounded-xl border border-[#E7E0D6] bg-white px-3 py-2 text-xs text-[#26211B]/60">
        {coverageSummaryLine()}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {highlights.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="border-[#E7E0D6] bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F5C4B]/10 text-[#1F5C4B]">
                <Icon className="h-4 w-4" />
              </div>
              <CardTitle className="text-sm font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-[#26211B]/70">
              {text}
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-[#26211B]/55">
        <UserX className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Outil d’information uniquement — ne constitue pas un conseil fiscal personnalisé ni un
        avis d’avocat.
      </p>
    </div>
  );
}
