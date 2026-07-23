/**
 * Ancres de jurisprudence (JP) — ids IFG uniquement.
 * Pas de holding inventé : libellé catalog + angle d’usage + sha256.
 */

export interface CaseLawAnchor {
  ifgId: string;
  label: string;
  sha256: string;
  validFrom: string;
  verifiedAt: string;
  kbIds: string[];
  themes: string[];
  url: string;
  angle: string;
}

const V = "2026-07-23";

export const CASE_LAW_ANCHORS: CaseLawAnchor[] = [
  {
    ifgId: "ECLI:FR:CECHR:2017:397650.20171220",
    label: "CE n° 397650 — 20 déc. 2017",
    sha256: "dcc9dc77a63f5ce82d89c79c2c6e71e66152d3bb461e87a940d232251deccc3c",
    validFrom: "2017-12-20",
    verifiedAt: V,
    kbIds: ["ir-quotient-familial", "ir-bareme-2026", "ir-decote"],
    themes: ["quotient", "parts", "familial", "bareme", "ir"],
    url: "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000036241520",
    angle:
      "Référence JP sur le contentieux lié au quotient / imposition des foyers — lire le texte scellé pour le motif.",
  },
  {
    ifgId: "ECLI:FR:CECHR:2021:434517.20210705",
    label: "CE n° 434517 — 5 juil. 2021",
    sha256: "72dfcc47fe721ff6cb2660ac08d804c71477d2202c82cd9fe67826b782271367",
    validFrom: "2021-07-05",
    verifiedAt: V,
    kbIds: ["ir-quotient-familial", "ir-pacs-mariage-foyer"],
    themes: ["quotient", "foyer", "parts", "ir"],
    url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2021-07-05/434517",
    angle:
      "Décision CE utile en revue Pro pour sécuriser l’analyse foyer / QF.",
  },
  {
    ifgId: "ECLI:FR:CECHR:2024:471998.20240611",
    label: "CE n° 471998 — 11 juin 2024",
    sha256: "3c794577a4d1a96fb21c97a32fb1ffb797963dc87cc05dd5d0e45d88671f9b43",
    validFrom: "2024-06-11",
    verifiedAt: V,
    kbIds: ["ir-abattement-10-frais-reels", "ir-salaires-pensions"],
    themes: ["frais", "salaires", "professionnels", "deduction", "ir"],
    url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-06-11/471998",
    angle:
      "JP récente CE rattachée aux frais / revenus d’activité — visa et dispositif dans le store.",
  },
  {
    ifgId: "ECLI:FR:CECHR:2023:459024.20230606",
    label: "CE n° 459024 — 6 juin 2023",
    sha256: "b3e3e55741e2d701c486715e7bfcbe2449e49f776e0e5af1ec4ba8934b7a220f",
    validFrom: "2023-06-06",
    verifiedAt: V,
    kbIds: ["ir-emploi-domicile", "ir-garde-enfants"],
    themes: ["credit impot", "emploi domicile", "services", "ir"],
    url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2023-06-06/459024",
    angle:
      "JP CE sur avantages / services — utile pour le contrôle documentaire crédit d’impôt.",
  },
  {
    ifgId: "ECLI:FR:CESSR:2004:256092.20041006",
    label: "CE n° 256092 — 6 oct. 2004",
    sha256: "69920ae342db7b3a140f586ceda0f023f81016f6e6c452f24234680a050216c2",
    validFrom: "2004-10-06",
    verifiedAt: V,
    kbIds: ["ir-abattement-10-frais-reels"],
    themes: ["frais professionnels", "deduction", "ir"],
    url: "https://www.legifrance.gouv.fr/ceta/id/CETATEXT000008192918",
    angle:
      "Référence historique fréquente en doctrine sur les frais professionnels.",
  },
  {
    ifgId: "ECLI:FR:CECHR:2018:404083.20180704",
    label: "CE n° 404083 — 4 juil. 2018",
    sha256: "43c6b5789f7aae0995fc13ece7630ee09c989e6e32cbe8173102496c14e8605f",
    validFrom: "2018-07-04",
    verifiedAt: V,
    kbIds: ["ir-emploi-domicile", "tva-deduction-conditions-coefficient"],
    themes: ["credit impot", "tva", "deduction"],
    url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2018-07-04/404083",
    angle:
      "JP CE indexée sur des questions d’avantages fiscaux / déductions — confirmer le motif sur texte officiel.",
  },
];

export function caseLawForKbIds(kbIds: string[], limit = 3): CaseLawAnchor[] {
  const set = new Set(kbIds);
  const out: CaseLawAnchor[] = [];
  const seen = new Set<string>();
  for (const c of CASE_LAW_ANCHORS) {
    if (!c.kbIds.some((id) => set.has(id))) continue;
    if (seen.has(c.ifgId)) continue;
    seen.add(c.ifgId);
    out.push(c);
    if (out.length >= limit) break;
  }
  return out;
}

export function caseLawForThemes(themes: string[], limit = 3): CaseLawAnchor[] {
  const q = themes.map((t) => t.toLowerCase());
  const scored = CASE_LAW_ANCHORS.map((c) => {
    let s = 0;
    for (const th of c.themes) {
      for (const t of q) {
        if (th.includes(t) || t.includes(th)) s += 2;
      }
    }
    return { c, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const out: CaseLawAnchor[] = [];
  const seen = new Set<string>();
  for (const { c } of scored) {
    if (seen.has(c.ifgId)) continue;
    seen.add(c.ifgId);
    out.push(c);
    if (out.length >= limit) break;
  }
  return out;
}
