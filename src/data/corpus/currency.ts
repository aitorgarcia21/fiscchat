/**
 * Instantané de couverture + delta droit (IFG changes_since / catalog).
 */

import type { CoverageSnapshot } from "@/types/corpus";
import { STATUTE_ANCHORS } from "./statute-anchors";
import { CASE_LAW_ANCHORS } from "./case-law";
import { PLAYBOOKS } from "./playbooks";
import { allEntries } from "@/lib/kb";

export function getCoverageSnapshot(): CoverageSnapshot {
  return {
    verifiedAt: "2026-07-23",
    kbEntries: allEntries().length,
    statuteAnchors: STATUTE_ANCHORS.length,
    caseLawAnchors: CASE_LAW_ANCHORS.length,
    playbooks: PLAYBOOKS.length,
    cgiArticlesIndexedInStore: 4502,
    instruments: [
      {
        id: "FR/LEGITEXT000006069577",
        label: "Code général des impôts (CGI)",
        articles: 4502,
      },
      {
        id: "FR/LEGITEXT000006069583",
        label: "Livre des procédures fiscales (LPF)",
      },
    ],
    recentCgiChanges: [
      {
        type: "amended",
        id: "FR/LEGITEXT000006069577/575",
        effectiveFrom: "2026-01-01",
        sha256: "fbfcac5208e28e219cfeeb91f69e2d7c0df777c129c20bd0e726ea75aeea3441",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041472810",
      },
      {
        type: "amended",
        id: "FR/LEGITEXT000006069577/572",
        effectiveFrom: "2026-01-01",
        sha256: "fe06e83e51713456a7ddc230452250f9fbd26c941e4ad9bb7271aca29f50164c",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041472814",
      },
      {
        type: "amended",
        id: "FR/LEGITEXT000006069577/302 B",
        effectiveFrom: "2026-01-01",
        sha256: "e6de1b370c809a8531f603ff6f93a465cd583d4d9de0e9118a708833215b580e",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041535200",
      },
      {
        type: "amended",
        id: "FR/LEGITEXT000006069577/302 D bis",
        effectiveFrom: "2026-01-01",
        sha256: "85fada07967e9213bb6f56817c069ee9a5c2d14cf303c8f9ba9640a17c9d8905",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041535168",
      },
    ],
    goal: "Assistant fiscal FR Particulier + Pro : textes · JP · optimisations · toujours ancré.",
    honesty:
      "Le store IFG indexe le CGI complet (4502 art.). Le client embarque fiches + ancres scellées prioritaires ; l’extension article-par-article se fait par packs de mise à jour.",
  };
}

export function coverageSummaryLine(): string {
  const c = getCoverageSnapshot();
  return `${c.kbEntries} fiches · ${c.statuteAnchors} textes scellés · ${c.caseLawAnchors} JP · ${c.playbooks} playbooks · vérif. ${c.verifiedAt}`;
}
