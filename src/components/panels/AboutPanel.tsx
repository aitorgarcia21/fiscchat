import { Landmark, MessageSquareText, Search, WifiOff, Wallet, UserX, TriangleAlert } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const highlights = [
  {
    icon: MessageSquareText,
    title: "Assistant conversationnel",
    text: "Posez vos questions en langage courant : FiscChat vous répond en français clair, avec des renvois vers les textes officiels.",
  },
  {
    icon: Search,
    title: "Recherche locale, sans IA générative",
    text: "Aucune API, aucune IA générative : un moteur de recherche local interroge une base de connaissances issue du CGI et du BOFiP, rédigée et datée par des humains.",
  },
  {
    icon: WifiOff,
    title: "Hors-ligne après chargement",
    text: "Une fois la page chargée, tout fonctionne dans votre navigateur. Vous pouvez couper le réseau : FiscChat continue de répondre.",
  },
  {
    icon: Wallet,
    title: "Gratuit",
    text: "Aucun abonnement, aucun paiement, aucune fonctionnalité cachée.",
  },
  {
    icon: UserX,
    title: "Sans compte",
    text: "Pas d'inscription, pas d'e-mail, pas de mot de passe : vous utilisez l'outil immédiatement et anonymement.",
  },
]

export function AboutPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      {/* En-tête */}
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <Landmark className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">À propos de FiscChat</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            Un assistant conversationnel entièrement dédié à la fiscalité française des particuliers
            et des entreprises.
          </p>
        </div>
      </header>

      {/* Présentation */}
      <p className="text-sm leading-relaxed">
        FiscChat est un assistant de <strong>recherche documentaire</strong> spécialisé dans le Code
        général des impôts (CGI) et la doctrine administrative BOFiP. Contrairement aux chatbots
        classiques, il <strong>n'utilise aucune API ni aucune IA générative</strong> : ses réponses
        proviennent exclusivement d'une base de connaissances rédigée, vérifiée et datée, qu'un
        moteur de recherche local interroge directement dans votre navigateur.
      </p>

      {/* Points forts */}
      <div className="grid gap-3 sm:grid-cols-2">
        {highlights.map(({ icon: Icon, title, text }) => (
          <Card
            key={title}
            className="rounded-2xl border-[#E7E0D6] bg-white shadow-sm"
          >
            <CardHeader className="flex-row items-center gap-3 space-y-0 p-4 pb-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F5C4B]/10 text-[#1F5C4B]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <CardTitle className="text-sm font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-xs leading-relaxed text-[#26211B]/70">
              {text}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Avertissement */}
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-[#C4553B]/30 bg-[#C4553B]/10 p-4"
      >
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C4553B]" aria-hidden="true" />
        <p className="text-sm font-medium leading-relaxed text-[#26211B]">
          FiscChat est un outil d'information. Il ne remplace pas un conseil fiscal professionnel
          ni l'administration. Vérifiez toujours sur les sources officielles.
        </p>
      </div>

      {/* Version */}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E0D6] pt-4 text-xs text-[#26211B]/60">
        <span>
          FiscChat — version <strong className="text-[#1F5C4B]">1.0</strong>
        </span>
        <span>
          Base de connaissances mise à jour : <strong className="text-[#1F5C4B]">juillet 2026</strong>
        </span>
      </footer>
    </div>
  )
}
