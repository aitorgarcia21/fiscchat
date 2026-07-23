/**
 * Profil d'usage FiscChat : particulier vs professionnel.
 * Influence le ton, la profondeur technique et les playbooks affichés.
 */

export type Audience = "particulier" | "pro";

export const AUDIENCE_LABEL: Record<Audience, string> = {
  particulier: "Particulier",
  pro: "Professionnel",
};

export const AUDIENCE_HINT: Record<Audience, string> = {
  particulier:
    "Réponses claires, exemples concrets, démarches et points d’attention.",
  pro: "Réponses structurées (règle → application → JP → arbitrages), vocabulaire technique, pistes de revue dossier.",
};

const STORAGE_KEY = "fiscchat-audience-v1";

export function loadAudience(): Audience {
  if (typeof window === "undefined") return "particulier";
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === "pro" || v === "particulier") return v;
  } catch {
    /* ignore */
  }
  return "particulier";
}

export function saveAudience(audience: Audience): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, audience);
  } catch {
    /* ignore */
  }
}

/** Suggestions d’accueil selon le profil. */
export function suggestionsForAudience(
  audience: Audience,
): { domain: string; question: string }[] {
  if (audience === "pro") {
    return [
      {
        domain: "IR · barème",
        question:
          "Quels sont les leviers de revue d’un dossier IR (barème, décote, quotient) pour un foyer TMI 30 % ?",
      },
      {
        domain: "IR · frais",
        question:
          "Dans quels cas recommander les frais réels plutôt que l’abattement de 10 % ?",
      },
      {
        domain: "IR · RICI",
        question:
          "Quels points de contrôle sur le crédit d’impôt emploi à domicile (plafonds, nature des prestataires) ?",
      },
      {
        domain: "IR · fonciers",
        question:
          "Quels arbitrages micro-foncier / régime réel pour des revenus locatifs ?",
      },
      {
        domain: "Procédure",
        question:
          "Quels délais de reprise et pénalités en cas de retard de déclaration IR ?",
      },
      {
        domain: "IS / structure",
        question: "Quelles différences d’approche IR vs IS pour une activité libérale ?",
      },
    ];
  }
  return [
    {
      domain: "IR",
      question: "Quel est le barème de l’impôt sur le revenu en 2026 ?",
    },
    {
      domain: "IR",
      question: "Faut-il choisir les frais réels ou garder les 10 % ?",
    },
    {
      domain: "Crédit d’impôt",
      question: "Comment fonctionne le crédit d’impôt pour l’emploi à domicile ?",
    },
    {
      domain: "Famille",
      question: "Comment fonctionne le quotient familial et son plafonnement ?",
    },
    {
      domain: "Locatif",
      question: "Comment sont imposés mes revenus fonciers ?",
    },
    {
      domain: "Déclaration",
      question: "Quand dois-je déclarer mes revenus en 2026 ?",
    },
  ];
}
