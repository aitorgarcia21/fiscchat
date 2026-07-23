import {
  CircleQuestionMark,
  MessageCircleQuestionMark,
  SearchX,
  Ban,
  Phone,
  Briefcase,
  User,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const goodQuestions = [
  "Quel est le barème de l'impôt sur le revenu 2026 ?",
  "Frais réels ou abattement de 10 % — que choisir ?",
  "Quels leviers d’optimisation pour un foyer TMI 30 % ?",
  "Délai de reprise de l’administration fiscale ?",
  "Franchise en base de TVA : seuils et option ?",
];

const limits = [
  "Pas de chiffrage sur pièces : FiscChat n’analyse pas vos PDF ni votre liasse complète.",
  "Les holdings JP sont des ancres scellées (ECLI) — lisez toujours le texte de la décision.",
  "Les optimisations sont des arbitrages légaux documentés, pas des schémas d’abus de droit.",
  "Conseil personnalisé signé : réserve aux avocats fiscalistes / experts-comptables.",
];

export function HelpPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <CircleQuestionMark className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Guide d&apos;utilisation</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            FiscChat répond en mode <strong>Particulier</strong> ou <strong>Pro</strong> : textes,
            jurisprudence, optimisations courantes — sans LLM cloud.
          </p>
        </div>
      </header>

      <Accordion type="multiple" defaultValue={["modes", "questions"]} className="space-y-3">
        <AccordionItem
          value="modes"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <User className="h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              Modes Particulier et Professionnel
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 text-sm leading-relaxed text-[#26211B]/80">
            <p className="flex gap-2">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C4B]" />
              <span>
                <strong>Particulier</strong> — langage clair, exemples, optimisations du quotidien
                (frais réels, crédits d’impôt, donations…).
              </span>
            </p>
            <p className="flex gap-2">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C4B]" />
              <span>
                <strong>Pro</strong> — structure revue de dossier (règle → textes → JP →
                arbitrages → vigilance LPF), notes techniques.
              </span>
            </p>
            <p>
              Relances utiles : « et la JP ? », « quelles optimisations ? », « points de
              contrôle », « pour un couple ? ».
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="questions"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <MessageCircleQuestionMark className="h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              Comment poser une bonne question ?
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 text-sm leading-relaxed text-[#26211B]/80">
            <p>
              Une phrase complète, un sujet, l&apos;année si possible. En Pro : TMI, forme
              (IR/IS), type de revenus.
            </p>
            <ul className="space-y-2">
              {goodQuestions.map((q) => (
                <li
                  key={q}
                  className="rounded-xl border border-[#E7E0D6] bg-[#FAF7F2] px-3 py-2 text-[#1F5C4B]"
                >
                  « {q} »
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="notfound"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <SearchX className="h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              Si la réponse est partielle
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 text-sm leading-relaxed text-[#26211B]/80">
            <p>
              FiscChat s’appuie sur les fiches locales + ancres CGI/LPF/JP scellées. Si le sujet
              est rare, il renvoie vers Légifrance / BOFiP et propose des reformulations.
            </p>
            <p>
              Le store IFG indexe le CGI complet (4502 articles) : les packs d’ancres client
              s’étendent progressivement.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="limits"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <Ban className="h-4 w-4 shrink-0 text-[#C4553B]" aria-hidden="true" />
              Limites importantes
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm leading-relaxed text-[#26211B]/80">
              {limits.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="text-[#C4553B]">•</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="contact"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              Recours officiels
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-[#26211B]/80">
            <p>
              Impôts des particuliers : <strong>0 809 401 401</strong> · messagerie sécurisée sur{" "}
              <a
                className="font-medium text-[#1F5C4B] underline"
                href="https://www.impots.gouv.fr"
                target="_blank"
                rel="noreferrer"
              >
                impots.gouv.fr
              </a>
              .
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
