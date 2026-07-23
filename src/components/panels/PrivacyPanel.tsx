import { ShieldCheck, Lock, EyeOff, ServerOff, Network, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Aucune donnée ne quitte votre appareil",
    text: "Vos questions et les réponses restent dans votre navigateur, du début à la fin. Rien n'est transmis, jamais.",
  },
  {
    icon: ServerOff,
    title: "Aucune API, aucun serveur",
    text: "FiscChat ne contacte aucun serveur distant : il n'y a littéralement nulle part où envoyer vos données.",
  },
  {
    icon: Lock,
    title: "Stockage local uniquement",
    text: "Vos conversations sont conservées uniquement dans le localStorage de votre navigateur, sur votre machine. Vous seul y avez accès.",
  },
  {
    icon: EyeOff,
    title: "Aucun cookie, aucun traceur, aucune analytics",
    text: "Pas de mesure d'audience, pas de fingerprinting, pas de publicité. Nous ne savons même pas que vous existez — et c'est très bien ainsi.",
  },
]

function handleClearConversations() {
  const confirmed = window.confirm(
    "Effacer définitivement toutes vos conversations FiscChat ? Cette action est irréversible."
  )
  if (!confirmed) return
  localStorage.removeItem("fiscchat-conversations-v1")
  window.location.reload()
}

export function PrivacyPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      {/* En-tête */}
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">100% sûr et privé</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            La confidentialité n'est pas une option chez FiscChat : c'est l'architecture même de
            l'application.
          </p>
        </div>
      </header>

      {/* Garanties */}
      <ul className="space-y-4">
        {guarantees.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F5C4B]/10 text-[#1F5C4B]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-sm leading-relaxed text-[#26211B]/70">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Vérifiable */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#E7E0D6] bg-white p-4 shadow-sm">
        <Network className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold">Ne nous croyez pas sur parole : vérifiez.</p>
          <p className="text-[#26211B]/70">
            Ouvrez les outils de développement de votre navigateur (touche{" "}
            <kbd className="rounded-md border border-[#E7E0D6] bg-[#FAF7F2] px-1.5 py-0.5 text-xs">
              F12
            </kbd>
            ), onglet <strong>Réseau</strong> : après le chargement initial de la page, vous ne
            verrez <strong>aucune requête externe</strong>, quelle que soit votre utilisation.
          </p>
        </div>
      </div>

      {/* Effacement */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#C4553B]/30 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm leading-relaxed">
          <p className="font-semibold">Vous gardez le contrôle total.</p>
          <p className="text-[#26211B]/70">
            Supprimez l'intégralité de votre historique en un clic, immédiatement et sans trace.
          </p>
        </div>
        <Button
          type="button"
          onClick={handleClearConversations}
          className="shrink-0 rounded-xl bg-[#C4553B] text-white shadow-sm hover:bg-[#C4553B]/90"
        >
          <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
          Effacer toutes mes conversations
        </Button>
      </div>
    </div>
  )
}
