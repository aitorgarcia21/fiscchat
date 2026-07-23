import { CircleQuestionMark, MessageCircleQuestionMark, SearchX, Ban, Phone, TriangleAlert } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const goodQuestions = [
  "Quel est le barème de l'impôt sur le revenu 2026 ?",
  "Puis-je déduire mes frais de transport ?",
  "Quel abattement pour une donation à mon enfant ?",
]

const fallbackTips = [
  "Reformulez avec des termes simples, comme si vous parliez à un guichet des impôts.",
  "Essayez des mots-clés précis : « barème », « abattement », « crédit d'impôt », « TVA », « délai de reprise »…",
  "Consultez directement les sources officielles : Légifrance, BOFiP-Impôts, impots.gouv.fr.",
]

const limits = [
  "Pas de calcul personnalisé sur pièces : FiscChat ne peut pas analyser vos documents ni votre situation individuelle chiffrée.",
  "Pas de jurisprudence : la base couvre les textes et la doctrine, pas les décisions des tribunaux.",
  "Pas les impôts des collectivités locales (taxe foncière, taxe d'habitation, fiscalité locale détaillée).",
]

export function HelpPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      {/* En-tête */}
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <CircleQuestionMark className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Guide d'utilisation</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            Quelques conseils pour tirer le meilleur parti de FiscChat, en toute simplicité.
          </p>
        </div>
      </header>

      <Accordion type="multiple" defaultValue={["questions"]} className="space-y-3">
        {/* Poser une bonne question */}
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
              Écrivez comme vous parlez : une phrase complète, un sujet à la fois, et si possible
              l'année concernée. Plus votre question est précise, plus la réponse le sera.
            </p>
            <p className="font-semibold text-[#26211B]">Par exemple :</p>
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

        {/* Si l'assistant ne trouve pas */}
        <AccordionItem
          value="notfound"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <SearchX className="h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              Si l'assistant ne trouve pas de réponse
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 text-sm leading-relaxed text-[#26211B]/80">
            <ul className="list-disc space-y-1.5 pl-5">
              {fallbackTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <div className="flex items-start gap-3 rounded-xl border border-[#1F5C4B]/25 bg-[#1F5C4B]/5 p-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              <p>
                Pour une question sur votre situation personnelle, contactez l'administration
                fiscale au <strong>0 809 401 401</strong> (service gratuit + prix de l'appel),
                depuis votre espace sécurisé sur impots.gouv.fr ou auprès de votre centre des
                finances publiques.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Limites connues */}
        <AccordionItem
          value="limits"
          className="rounded-2xl border border-[#E7E0D6] bg-white px-4 shadow-sm"
        >
          <AccordionTrigger className="gap-3 text-left text-sm font-semibold hover:no-underline">
            <span className="flex items-center gap-3">
              <Ban className="h-4 w-4 shrink-0 text-[#C4553B]" aria-hidden="true" />
              Limites connues de l'assistant
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#26211B]/80">
              {limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Rappel de l'avertissement */}
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-[#C4553B]/30 bg-[#C4553B]/10 p-4"
      >
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C4553B]" aria-hidden="true" />
        <p className="text-sm font-medium leading-relaxed">
          Rappel : FiscChat est un outil d'information. Il ne remplace pas un conseil fiscal
          professionnel ni l'administration. Vérifiez toujours sur les sources officielles.
        </p>
      </div>
    </div>
  )
}
