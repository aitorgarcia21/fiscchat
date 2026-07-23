import { BookOpenCheck, ExternalLink, Scale, Shield } from "lucide-react";

import { getCoverageSnapshot } from "@/data/corpus/currency";

const officialSources = [
  {
    label: "Légifrance — CGI",
    description: "Code général des impôts consolidé (store IFG : 4502 articles).",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
  },
  {
    label: "Légifrance — LPF",
    description: "Livre des procédures fiscales (contrôles, délais, recours).",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069583/",
  },
  {
    label: "BOFiP-Impôts",
    description: "Doctrine administrative opposable.",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label: "impots.gouv.fr",
    description: "Démarches, barèmes, simulateurs officiels.",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "Conseil d’État / Légifrance JP",
    description: "Décisions (ECLI) ancrées dans FiscChat quand disponibles.",
    url: "https://www.conseil-etat.fr",
  },
];

const domains = [
  { code: "ir", label: "Impôt sur le revenu" },
  { code: "is", label: "Impôt sur les sociétés" },
  { code: "tva", label: "TVA" },
  { code: "patrimoine", label: "Patrimoine (IFI, donations, PV…)" },
  { code: "controle", label: "Contrôle & LPF" },
  { code: "bofip", label: "Doctrine & calendriers" },
];

export function SourcesPanel() {
  const cov = getCoverageSnapshot();

  return (
    <div className="w-full max-w-2xl space-y-6 rounded-2xl bg-[#FAF7F2] p-6 text-[#26211B] sm:p-8">
      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F5C4B] text-[#FAF7F2] shadow-sm">
          <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Méthode et sources</h2>
          <p className="text-sm leading-relaxed text-[#26211B]/70">
            Réponses ancrées : fiches locales + textes scellés IFG (sha256) + JP (ECLI) +
            playbooks d’arbitrages.
          </p>
        </div>
      </header>

      <section className="rounded-2xl border border-[#1F5C4B]/20 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#1F5C4B]">
          <Shield className="h-4 w-4" />
          Couverture vérifiée ({cov.verifiedAt})
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm text-[#26211B]/80 sm:grid-cols-3">
          <li>
            <strong>{cov.kbEntries}</strong> fiches
          </li>
          <li>
            <strong>{cov.statuteAnchors}</strong> textes scellés
          </li>
          <li>
            <strong>{cov.caseLawAnchors}</strong> JP
          </li>
          <li>
            <strong>{cov.playbooks}</strong> playbooks
          </li>
          <li className="col-span-2 sm:col-span-2">
            CGI store : <strong>{cov.cgiArticlesIndexedInStore}</strong> art.
          </li>
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-[#26211B]/55">{cov.honesty}</p>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#1F5C4B]">
          Sources officielles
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
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1F5C4B] underline decoration-[#1F5C4B]/30 underline-offset-2"
                  >
                    {source.label}
                  </a>
                </p>
                <p className="text-[#26211B]/70">{source.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#1F5C4B]">
          <Scale className="h-4 w-4" />
          Domaines couverts
        </h3>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {domains.map((d) => (
            <li
              key={d.code}
              className="rounded-xl border border-[#E7E0D6] bg-white px-3 py-2 text-sm"
            >
              <span className="font-mono text-xs text-[#1F5C4B]">{d.code}</span> — {d.label}
            </li>
          ))}
        </ul>
      </section>

      {cov.recentCgiChanges.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[#1F5C4B]">
            Évolutions CGI récentes (IFG)
          </h3>
          <ul className="space-y-1.5 text-sm">
            {cov.recentCgiChanges.map((c) => (
              <li key={c.id} className="rounded-xl border border-[#E7E0D6] bg-white px-3 py-2">
                <span className="font-medium">{c.type}</span>{" "}
                <a
                  href={c.url}
                  className="text-[#1F5C4B] underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.id}
                </a>
                <span className="text-[#26211B]/50"> · {c.effectiveFrom}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
