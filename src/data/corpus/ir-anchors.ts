/**
 * Ancres IFG scellées pour le domaine IR (prototype).
 * Chaque entrée lie une fiche / thème à un id canonique CGI + empreinte sha256
 * de l'expression en vigueur au moment de la vérification store.
 *
 * Source de vérité des ids : store IFG (FR/LEGITEXT000006069577 = CGI).
 * Ne pas inventer d'ids : seuls les ids résolus via le catalog/official_text.
 */

export interface IrAnchor {
  /** Identifiant fiche KB liée (optionnel). */
  kbId?: string;
  /** Thèmes / mots-clés pour rattacher la citation. */
  themes: string[];
  /** Id canonique IFG (instrument-scoped). */
  ifgId: string;
  /** Libellé humain (CGI art. …). */
  label: string;
  /** URL Légifrance stable (affichage). */
  url: string;
  /** Empreinte de l'expression scellée vérifiée. */
  sha256: string;
  /** validFrom de l'expression courante (ISO). */
  validFrom: string;
  /** Date de vérification store (ISO jour). */
  verifiedAt: string;
}

/** Ancres IR vérifiées le 2026-07-23 via IFG citation_verify (in_force). */
export const IR_ANCHORS: IrAnchor[] = [
  {
    kbId: "ir-bareme-2026",
    themes: ["bareme", "tranche", "tmi", "progressif", "197", "decote"],
    ifgId: "FR/LEGITEXT000006069577/197",
    label: "CGI, art. 197",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "4259db57733d7ad8a15a0bf672d33766caea972697435cfce2269be33c7346d0",
    validFrom: "2026-02-21",
    verifiedAt: "2026-07-23",
  },
  {
    kbId: "ir-decote",
    themes: ["decote", "petit impot", "197"],
    ifgId: "FR/LEGITEXT000006069577/197",
    label: "CGI, art. 197 (décote)",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "4259db57733d7ad8a15a0bf672d33766caea972697435cfce2269be33c7346d0",
    validFrom: "2026-02-21",
    verifiedAt: "2026-07-23",
  },
  {
    kbId: "ir-quotient-familial",
    themes: ["quotient", "parts", "plafonnement", "193", "familial"],
    ifgId: "FR/LEGITEXT000006069577/193",
    label: "CGI, art. 193",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "92278416f1da7dee1ed5928ae9427878c047cec2dd5510e543832312ea7f19b8",
    validFrom: "2026-07-01",
    verifiedAt: "2026-07-23",
  },
  {
    kbId: "ir-abattement-10-frais-reels",
    themes: ["frais reels", "abattement", "83", "frais professionnels", "kilometrique"],
    ifgId: "FR/LEGITEXT000006069577/83",
    label: "CGI, art. 83",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "a8298943cb1868942254347e1ddb041aacc6d86df46070c5dc4299bb59127068",
    validFrom: "2026-07-01",
    verifiedAt: "2026-07-23",
  },
  {
    kbId: "ir-salaires-pensions",
    themes: ["salaire", "pension", "retraite", "traitement"],
    ifgId: "FR/LEGITEXT000006069577/83",
    label: "CGI, art. 83",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "a8298943cb1868942254347e1ddb041aacc6d86df46070c5dc4299bb59127068",
    validFrom: "2026-07-01",
    verifiedAt: "2026-07-23",
  },
  {
    kbId: "ir-emploi-domicile",
    themes: ["emploi domicile", "cesu", "services a la personne", "199 sexdecies"],
    ifgId: "FR/LEGITEXT000006069577/199 sexdecies",
    label: "CGI, art. 199 sexdecies",
    url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/",
    sha256: "deb2b2405cff594431f33dbccdba448c8f50d07a951686ec693f453ac3e3fbd1",
    validFrom: "2026-06-14",
    verifiedAt: "2026-07-23",
  },
];

export function anchorsForKbIds(kbIds: string[]): IrAnchor[] {
  const set = new Set(kbIds);
  const out: IrAnchor[] = [];
  const seen = new Set<string>();
  for (const a of IR_ANCHORS) {
    if (a.kbId && set.has(a.kbId) && !seen.has(a.ifgId)) {
      seen.add(a.ifgId);
      out.push(a);
    }
  }
  return out;
}
