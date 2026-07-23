import { BookOpenCheck, ExternalLink, Scale, TriangleAlert } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const officialSources = [
  {
    label: "Légifrance",
    description: "Code général des impôts consolidé — le texte de loi qui fait foi.",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    label: "BOFiP-Impôts",
    description: "Doctrine administrative officielle, opposable à l'administration.",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label: "impots.gouv.fr",
    description: "Portail de l'administration fiscale : démarches, barèmes, simulateurs.",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "service-public.fr",
    description: "Explications pratiques et démarches pour les particuliers et les entreprises.",
    url: "https://www.service-public.fr",
  },
  {
    label: "economie.gouv.fr",
    description: "Ministère de l'Économie et des Finances : actualité et dossiers de fond.",
    url: "https://www.economie.gouv.fr",
  },
]

const domains = [
  { code: "ir", label: "Impôt sur le revenu (barèmes, réductions, crédits d'impôt)" },
  { code: "is", label: "Impôt sur les sociétés" },
  { code: "tva", label: "TVA (taxe sur la valeur ajoutée)" },
  { code: "patrimoine", label: "Patrimoine (IFI, donations, successions, plus-values)" },
  { code: "controle", label: "Contrôle fiscal (vérification, recours, sanctions)" },
  { code: "bofip", label: "Doctrine administrative BOFiP et opposabilité" },
]

export function SourcesPanel() {
  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      {/* En-tête */}
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Méthode et sources</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            Chaque réponse de FiscChat s'appuie sur une base de connaissances rédigée à partir des
            textes officiels, et renvoie vers eux.
          </p>
        </div>
      </header>

      {/* Sources officielles */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#1F5C4B]">
          Nos sources officielles
        </h3>
        <ul className="space-y-2">
          {officialSources.map((source) => (
            <li
              key={source.label}
              className="flex items-start gap-3 rounded-2xl border border-[#E7E0D6] bg-white p-3 shadow-sm"
            >
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
              <div className="text-sm leading-relaxed">
                <p className="font-semibold">
                  {source.label}{" "}
                  <span className="font-normal text-[#26211B]/50">— {source.url}</span>
                </p>
                <p className="text-[#26211B]/70">{source.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Opposabilité BOFiP */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#1F5C4B]/25 bg-[#1F5C4B]/5 p-4">
        <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5C4B]" aria-hidden="true" />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold">Pourquoi le BOFiP compte : l'opposabilité de la doctrine.</p>
          <p className="text-[#26211B]/80">
            En vertu de l'<strong>article L80 B du Livre des procédures fiscales (LPF)</strong>,
            l'administration ne peut pas vous infliger d'imposition ou de pénalité lorsque vous
            vous êtes conformé à une interprétation officielle publiée au BOFiP, même si cette
            interprétation est remise en cause par la suite. La doctrine BOFiP vous est donc{" "}
            <strong>opposable</strong> : c'est une garantie pour le contribuable.
          </p>
        </div>
      </section>

      {/* Domaines couverts */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#1F5C4B]">
          Les 6 domaines couverts par la base
        </h3>
        <div className="overflow-hidden rounded-2xl border border-[#E7E0D6] bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="border-[#E7E0D6] hover:bg-transparent">
                <TableHead className="w-32 text-[#1F5C4B]">Code</TableHead>
                <TableHead className="text-[#1F5C4B]">Domaine</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {domains.map((domain) => (
                <TableRow key={domain.code} className="border-[#E7E0D6]">
                  <TableCell>
                    <code className="rounded-md bg-[#FAF7F2] px-2 py-0.5 text-xs font-semibold text-[#C4553B]">
                      {domain.code}
                    </code>
                  </TableCell>
                  <TableCell className="text-sm">{domain.label}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Avertissement fraîcheur */}
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-[#C4553B]/30 bg-[#C4553B]/10 p-4"
      >
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C4553B]" aria-hidden="true" />
        <p className="text-sm leading-relaxed">
          Les montants et barèmes cités sont datés de <strong>juillet 2026</strong> et peuvent
          évoluer (lois de finances, décrets, actualisations). Vérifiez toujours le texte
          consolidé en vigueur sur <strong>Légifrance</strong> avant toute décision.
        </p>
      </div>
    </div>
  )
}
