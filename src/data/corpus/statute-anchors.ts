/**
 * Ancres législatives multi-domaines (CGI + LPF).
 * Tous les ids ont été vérifiés IFG citation_verify (in_force) au verifiedAt.
 */

import type { StatuteAnchor } from "@/types/corpus";

export type { StatuteAnchor };

const V = "2026-07-23";
const CGI = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069577/";
const LPF = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069583/";

export const STATUTE_ANCHORS: StatuteAnchor[] = [
  // —— IR ——
  {
    ifgId: "FR/LEGITEXT000006069577/13",
    label: "CGI, art. 13",
    domain: "ir",
    themes: ["revenu imposable", "benefice", "categories"],
    kbIds: ["ir-salaires-pensions", "ir-revenus-fonciers"],
    sha256: "dc6ba8ee3d2fe4e58d92d3137083fc9457d11965b11cbe94c7510854e598673c",
    validFrom: "2023-01-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/83",
    label: "CGI, art. 83",
    domain: "ir",
    themes: ["frais reels", "abattement", "salaires", "frais professionnels"],
    kbIds: ["ir-abattement-10-frais-reels", "ir-salaires-pensions"],
    sha256: "a8298943cb1868942254347e1ddb041aacc6d86df46070c5dc4299bb59127068",
    validFrom: "2026-07-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/156",
    label: "CGI, art. 156",
    domain: "ir",
    themes: ["charges deductibles", "pension alimentaire", "deficit"],
    kbIds: ["ir-pension-alimentaire-enfant"],
    sha256: "ea8251f105aa74b260e093ed859d37f15f1b518f4eb583ecd553952ea63083e4",
    validFrom: "2026-07-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/193",
    label: "CGI, art. 193",
    domain: "ir",
    themes: ["quotient familial", "parts"],
    kbIds: ["ir-quotient-familial"],
    sha256: "92278416f1da7dee1ed5928ae9427878c047cec2dd5510e543832312ea7f19b8",
    validFrom: "2026-07-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/197",
    label: "CGI, art. 197",
    domain: "ir",
    themes: ["bareme", "decote", "tranche", "tmi", "progressif"],
    kbIds: ["ir-bareme-2026", "ir-decote", "ir-quotient-familial"],
    sha256: "4259db57733d7ad8a15a0bf672d33766caea972697435cfce2269be33c7346d0",
    validFrom: "2026-02-21",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/199 sexdecies",
    label: "CGI, art. 199 sexdecies",
    domain: "ir",
    themes: ["emploi domicile", "cesu", "credit impot", "services"],
    kbIds: ["ir-emploi-domicile", "ir-garde-enfants"],
    sha256: "deb2b2405cff594431f33dbccdba448c8f50d07a951686ec693f453ac3e3fbd1",
    validFrom: "2026-06-14",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/200",
    label: "CGI, art. 200",
    domain: "ir",
    themes: ["dons", "reduction impot", "mecenat particulier"],
    kbIds: ["ir-dons"],
    sha256: "41b8ff6d7198bb8d90e2d8bf72554407cf2a76e0bd673865cbda4f29576dd55e",
    validFrom: "2026-02-21",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  // —— TVA ——
  {
    ifgId: "FR/LEGITEXT000006069577/256",
    label: "CGI, art. 256",
    domain: "tva",
    themes: ["tva", "livraison", "prestation", "assujetti", "fait generateur"],
    kbIds: [],
    sha256: "8a06d93d20c01ebd4f5118649facf454169901d8ee731de28b3ebcb41ac2e147",
    validFrom: "2022-01-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/257",
    label: "CGI, art. 257",
    domain: "tva",
    themes: ["tva", "operations", "imposable"],
    kbIds: [],
    sha256: "a89bd26e2de741efb391be016ad2ca769044537273d1dc664a6e0e6ed3507d32",
    validFrom: "2022-08-18",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/278",
    label: "CGI, art. 278",
    domain: "tva",
    themes: ["tva", "taux normal", "20%"],
    kbIds: [],
    sha256: "1c15e556525788ee400f8de5156694130c98500b15dc2145d76d9fb8920da5f9",
    validFrom: "2014-01-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/293 B",
    label: "CGI, art. 293 B",
    domain: "tva",
    themes: ["franchise", "base tva", "seuil", "micro"],
    kbIds: [],
    sha256: "1fefa9af154edabe5e67e5ee20a8f0486294aae50239959e89fe76b98bf71c5b",
    validFrom: "2025-03-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  // —— IS ——
  {
    ifgId: "FR/LEGITEXT000006069577/205",
    label: "CGI, art. 205",
    domain: "is",
    themes: ["impot societes", "champ", "personnes morales"],
    kbIds: [],
    sha256: "8fa0cb4b773bc06ca08625ed582573606ffc2b1af2e434efacbcc9a8ef31b98e",
    validFrom: "1979-07-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/206",
    label: "CGI, art. 206",
    domain: "is",
    themes: ["is", "societes", "assujettissement"],
    kbIds: [],
    sha256: "4ea70794f970d3279c36e242eca740f5336d53e7ff33aed1017264aa64bdfb9a",
    validFrom: "2026-07-01",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/219",
    label: "CGI, art. 219",
    domain: "is",
    themes: ["taux is", "25%", "pme", "benefice"],
    kbIds: [],
    sha256: "e9b634d0cdf17b194b87f416504e2336b43ef51173f7272cb0b4c6bc7b24c9df",
    validFrom: "2026-02-21",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  // —— Patrimoine ——
  {
    ifgId: "FR/LEGITEXT000006069577/750 ter",
    label: "CGI, art. 750 ter",
    domain: "patrimoine",
    themes: ["succession", "donation", "droits", "mutation"],
    kbIds: [],
    sha256: "e384acc8130f361a68ec9731b72fb826e25fd50910468ac8c07e2545f60be0b5",
    validFrom: "2011-07-31",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  {
    ifgId: "FR/LEGITEXT000006069577/777",
    label: "CGI, art. 777",
    domain: "patrimoine",
    themes: ["bareme", "succession", "donation", "droits de mutation"],
    kbIds: [],
    sha256: "21a837a1f2c930d65cd3f5e2939cd8b0d592bb1a4e6945e2dc4afd498f2e095b",
    validFrom: "2014-12-30",
    verifiedAt: V,
    url: CGI,
    instrument: "CGI",
  },
  // —— LPF / procédure ——
  {
    ifgId: "FR/LEGITEXT000006069583/L.10",
    label: "LPF, art. L. 10",
    domain: "controle",
    themes: ["droit de controle", "administration", "verification"],
    kbIds: [],
    sha256: "3bb4af278d09e1c1f8551c08fe3a1dfaae1bfca3795745a1f32311388bdc1e3c",
    validFrom: "2016-01-01",
    verifiedAt: V,
    url: LPF,
    instrument: "LPF",
  },
  {
    ifgId: "FR/LEGITEXT000006069583/L.55",
    label: "LPF, art. L. 55",
    domain: "controle",
    themes: ["proposition de rectification", "procedure", "contradictoire"],
    kbIds: [],
    sha256: "28f5c598f293faa17767b203aecc4460766363829e8c71b4db0d68ddf406fb58",
    validFrom: "2009-11-01",
    verifiedAt: V,
    url: LPF,
    instrument: "LPF",
  },
  {
    ifgId: "FR/LEGITEXT000006069583/L.169",
    label: "LPF, art. L. 169",
    domain: "controle",
    themes: ["delai de reprise", "prescription", "droit de reprise"],
    kbIds: [],
    sha256: "c56c7b5749276a474f3e161b536cf86adb94c6642ee4b30eeb0658f88f9819b2",
    validFrom: "2026-07-01",
    verifiedAt: V,
    url: LPF,
    instrument: "LPF",
  },
];

export function statuteAnchorsForKbIds(kbIds: string[]): StatuteAnchor[] {
  const set = new Set(kbIds);
  const out: StatuteAnchor[] = [];
  const seen = new Set<string>();
  for (const a of STATUTE_ANCHORS) {
    if (a.kbIds?.some((id) => set.has(id)) && !seen.has(a.ifgId)) {
      seen.add(a.ifgId);
      out.push(a);
    }
  }
  return out;
}

export function statuteAnchorsForThemes(themes: string[], limit = 4): StatuteAnchor[] {
  const stems = themes.map((t) => t.toLowerCase());
  const scored = STATUTE_ANCHORS.map((a) => {
    let s = 0;
    for (const th of a.themes) {
      for (const q of stems) {
        if (th.includes(q) || q.includes(th)) s += 2;
        else if (q.split(/\s+/).some((w) => w.length > 3 && th.includes(w))) s += 1;
      }
    }
    return { a, s };
  })
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s);
  const out: StatuteAnchor[] = [];
  const seen = new Set<string>();
  for (const { a } of scored) {
    if (seen.has(a.ifgId)) continue;
    seen.add(a.ifgId);
    out.push(a);
    if (out.length >= limit) break;
  }
  return out;
}
