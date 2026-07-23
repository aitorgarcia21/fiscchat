/**
 * Playbooks d’arbitrages / optimisations **déjà documentés** dans les fiches KB.
 *
 * Règle stricte : aucun schéma d’évasion, aucune promesse de gain.
 * Uniquement des arbitrages légaux usuels (choix de régime, plafonds, options)
 * déjà décrits dans le contenu local — reformulés pour Particulier / Pro.
 */

import type { Audience } from "@/lib/chat/audience";

export interface Playbook {
  id: string;
  /** Fiches KB auxquelles rattacher le playbook. */
  kbIds: string[];
  themes: string[];
  audiences: Audience[];
  title: string;
  /** Leviers / arbitrages fréquents (information). */
  levers: string[];
  /** Points de vigilance (contrôle, conditions, abus de droit). */
  vigilance: string[];
  /** Notes techniques réservées au mode Pro. */
  proNotes?: string[];
}

export const PLAYBOOKS: Playbook[] = [
  {
    id: "pb-bareme-decote-qf",
    kbIds: ["ir-bareme-2026", "ir-decote", "ir-quotient-familial", "ir-pacs-mariage-foyer"],
    themes: ["bareme", "decote", "quotient", "parts", "tmi", "couple", "pacs"],
    audiences: ["particulier", "pro"],
    title: "Barème · décote · quotient familial",
    levers: [
      "Vérifier le **nombre de parts** (enfants, parent isolé case T, invalidité) avant de lire le barème.",
      "Comparer l’effet **décote individuelle vs couple** : deux modestes peuvent parfois payer plus après mariage/Pacs.",
      "Anticiper le **plafonnement du quotient familial** (demi-parts supplémentaires plafonnées).",
      "Utiliser le **simulateur officiel** pour chiffrer TMI / taux moyen après décote et RICI.",
    ],
    vigilance: [
      "Le TMI ne s’applique qu’à la **fraction** de revenu dans la dernière tranche, pas à tout le revenu.",
      "Les montants de barème/décote/plafonds sont **annuels** (revenus N / imposition N+1).",
    ],
    proNotes: [
      "Revue dossier : reconstituer RNI → QF → barème → plafonnement QF → décote → RICI.",
      "Sensibilité : variation d’une demi-part vs plafonnement 1 807 € (montants fiche 2026).",
      "Flag mariage/Pacs année N : option imposition séparée si prévue, impact décote.",
    ],
  },
  {
    id: "pb-frais-reels",
    kbIds: ["ir-abattement-10-frais-reels", "ir-salaires-pensions"],
    themes: ["frais reels", "abattement", "10%", "kilometrique", "teletravail"],
    audiences: ["particulier", "pro"],
    title: "Abattement 10 % vs frais réels",
    levers: [
      "Comparer le total des frais **justifiables et non remboursés** au forfait 10 % (min/max annuels).",
      "Profils souvent favorables au réel : longs trajets, double résidence, matériel pro non remboursé.",
      "Option **individuelle et annuelle** : chaque membre du foyer peut choisir différemment.",
    ],
    vigilance: [
      "Option **globale** : pas de mix forfait + réel sur les mêmes revenus.",
      "Remboursements employeur à **réintégrer** si vous passez au réel.",
      "Conserver les justificatifs (délai de contrôle).",
    ],
    proNotes: [
      "Check-list : barème km officiel, repas (part personnelle), télétravail, formation.",
      "Gain ≈ (frais − 10 %) × TMI — matérialiser dans la note de mission.",
      "Cohérence 1AK–1DK / bulletins / notes de frais.",
    ],
  },
  {
    id: "pb-emploi-domicile",
    kbIds: ["ir-emploi-domicile", "ir-garde-enfants"],
    themes: ["emploi domicile", "cesu", "credit impot", "services a la personne", "garde"],
    audiences: ["particulier", "pro"],
    title: "Crédit d’impôt services à la personne",
    levers: [
      "Crédit **50 %** des dépenses éligibles dans la limite des plafonds (majors enfants / invalidité / 1re année).",
      "Activer l’**avance immédiate** (Cesu+ / prestataire) pour éviter d’avancer la trésorerie.",
      "Distinguer **garde à domicile** vs **crèche / assistante maternelle** (dispositifs différents).",
    ],
    vigilance: [
      "Déclarer la **nature** et la **modalité** d’intervention (emploi direct, mandataire, prestataire).",
      "Net des aides (Cesu préfinancés, aides employeur/collectivité).",
      "Sous-plafonds bricolage / jardinage / informatique inclus dans le plafond global.",
    ],
    proNotes: [
      "Contrôle documentaire : factures, URSSAF, cohérence 7DB / RICI.",
      "Veille plafonds LF et case reporting 2026 (organisme + modalité).",
    ],
  },
  {
    id: "pb-foncier-meuble",
    kbIds: ["ir-revenus-fonciers", "ir-location-meublee", "ir-pinel", "ir-denormandie-locavantages"],
    themes: ["foncier", "meuble", "lmnp", "micro", "reel", "pinel", "deficit foncier"],
    audiences: ["particulier", "pro"],
    title: "Locatif nu / meublé / niches",
    levers: [
      "Arbitrer **micro-foncier** vs **réel** (charges, intérêts d’emprunt, travaux).",
      "Meublé : régime **micro-BIC** vs réel (amortissements en LMNP — conditions à vérifier).",
      "Niches (Pinel, Denormandie, Loc’Avantages) : éligibilité, plafonds de loyer/ressources, engagement de durée.",
    ],
    vigilance: [
      "Déficit foncier : règles d’imputation et report — ne pas confondre avec meublé.",
      "Requaliﬁcation meublé / activité pro si seuils et conditions d’exploitation dépassés.",
      "Engagements de location non respectés → reprise de l’avantage.",
    ],
    proNotes: [
      "Matrice de choix : type de bien, horizon, TMI, capacité de travaux, trésorerie.",
      "Contrôle croisé liasses 2044 / 2031 / 2042 C PRO selon régime.",
    ],
  },
  {
    id: "pb-declaration-procedure",
    kbIds: ["ir-calendrier-declaration", "ir-penalites-retard", "ir-prelevement-source"],
    themes: ["declaration", "retard", "penalite", "pas", "prelevement source", "controle"],
    audiences: ["particulier", "pro"],
    title: "Déclaration, PAS et retard",
    levers: [
      "Mettre à jour le **taux de PAS** après changement de situation (évite trop-perçu / reste à charge).",
      "Anticiper le **calendrier** de télédéclaration selon le département.",
      "En cas d’erreur : rectification spontanée souvent plus favorable qu’un contrôle.",
    ],
    vigilance: [
      "Majoration et intérêts de retard en cas de dépôt tardif ou insuffisance.",
      "Délais de reprise de l’administration (LPF) selon la nature de l’infraction.",
    ],
    proNotes: [
      "Cartographier risques LPF (droit de reprise, majorations 10/40/80 %).",
      "Prioriser les dossiers proches des échéances et les revenus hors prérempli.",
    ],
  },
  {
    id: "pb-dons-reductions",
    kbIds: ["ir-dons", "is-mecenat"],
    themes: ["dons", "reduction", "mecenat", "association"],
    audiences: ["particulier", "pro"],
    title: "Dons et réductions d’impôt",
    levers: [
      "Vérifier le **taux** applicable (organisme d’intérêt général vs aide aux personnes en difficulté).",
      "Respecter le **plafond** de revenu imposable ; report possible de l’excédent selon les règles.",
    ],
    vigilance: [
      "Reçu fiscal obligatoire ; organismes éligibles uniquement.",
      "Ne pas confondre réduction IR et mécénat des entreprises (régimes distincts).",
    ],
    proNotes: [
      "Contrôle de la nature de l’organisme et du reçu cerfa.",
      "Articulation avec IFI / IS si client multi-impositions.",
    ],
  },
  {
    id: "pb-tva-taux-franchise",
    kbIds: [
      "tva-taux-normal-20",
      "tva-taux-intermediaire-10",
      "tva-taux-reduit-55",
      "tva-franchise-en-base",
      "tva-regimes-et-declarations",
    ],
    themes: ["tva", "taux", "franchise", "293", "assujetti", "facture"],
    audiences: ["particulier", "pro"],
    title: "TVA : taux, franchise et régimes",
    levers: [
      "Cartographier le **taux** applicable (20 / 10 / 5,5 / 2,1) avant toute facturation.",
      "Surveiller les **seuils de franchise en base** (art. 293 B) et l’option volontaire à la TVA.",
      "Choisir le **régime** (réel normal / simplifié) selon le CA et la trésorerie de TVA.",
    ],
    vigilance: [
      "Mentions obligatoires sur factures ; autoliquidation dans les cas prévus.",
      "Franchise : pas de droit à déduction — arbitrer avec le volume d’achats taxés.",
    ],
    proNotes: [
      "Revue : coefficient de déduction, exclusions (véhicules…), OSS/IOSS e-commerce.",
      "Points de contrôle : cohérence CA / déclarations CA3-CA12, crédits de TVA.",
    ],
  },
  {
    id: "pb-is-structure",
    kbIds: [
      "is-taux-normal-reduit",
      "is-pme-fiscale",
      "is-deficits",
      "is-eurl-sasu",
      "is-micro-entreprise",
      "is-integration-fiscale",
      "is-dividendes",
    ],
    themes: ["is", "societe", "taux", "pme", "deficit", "dividende", "sas", "eurl"],
    audiences: ["particulier", "pro"],
    title: "IS, forme sociale et sortie de cash",
    levers: [
      "Vérifier l’éligibilité au **taux réduit PME** vs taux normal (art. 219).",
      "Arbitrer **IS vs IR** (EURL/SASU à l’IS, micro, holding) selon rémunération / dividendes.",
      "Utiliser le **report de déficits** et la discipline des acomptes IS.",
    ],
    vigilance: [
      "Rémunérations / avantages en nature : cohérence sociale + fiscale.",
      "Intégration fiscale : conditions strictes et documentation groupe.",
    ],
    proNotes: [
      "Note de structure : RNI perso vs résultat fiscal, PFU vs barème sur dividendes.",
      "Check CIR / mécénat / amortissements si R&D ou investissement.",
    ],
  },
  {
    id: "pb-patrimoine-transmission",
    kbIds: [
      "donation-abattements-parente",
      "donation-bareme-ligne-directe",
      "succession-droits",
      "assurance-vie-succession",
      "demembrement-usufruit-nue-propriete",
      "ifi-seuil-bareme",
      "plus-value-residence-principale",
      "lmnp-reel-amortissement",
    ],
    themes: ["donation", "succession", "ifi", "plus-value", "demembrement", "assurance vie"],
    audiences: ["particulier", "pro"],
    title: "Patrimoine, transmission et IFI",
    levers: [
      "Utiliser les **abattements** donation (renouvelables) et le barème en ligne directe.",
      "Comparer **donation / donation-partage / assurance-vie** selon l’âge et les liquidités.",
      "Démembrement : caler usufruit / nue-propriété sur l’objectif (revenus vs transmission).",
      "IFI : vérifier seuil, assiette et exonérations avant toute stratégie immobilière.",
    ],
    vigilance: [
      "Plus-values immobilières : résidence principale vs résidence secondaire (abattements durée).",
      "Requaliﬁcations et délais de rapport successoral — anticipation notariale.",
    ],
    proNotes: [
      "Cartographie familiale + horizon 5/10/15 ans avant tout acte.",
      "Croiser CGI transmission (750 ter, 777…) et doctrine BOFiP successions.",
    ],
  },
  {
    id: "pb-controle-lpf",
    kbIds: [
      "types-controle",
      "deroulement-controle",
      "delais-reprise",
      "majorations-sanctions",
      "droit-erreur-essoc",
      "rescrits",
      "regularisation-spontanee",
      "recours-gracieux-reclamation",
    ],
    themes: ["controle", "reprise", "penalite", "lpf", "rescrit", "reclamation"],
    audiences: ["particulier", "pro"],
    title: "Contrôle fiscal, délais et sécurisation",
    levers: [
      "Prioriser la **régularisation spontanée** et le droit à l’erreur quand les conditions sont réunies.",
      "Sécuriser en amont via **rescrit** sur les montages à fort enjeu.",
      "Connaître le **délai de reprise** (LPF L. 169) selon la nature de l’impôt / manquement.",
    ],
    vigilance: [
      "Majorations 10 / 40 / 80 % : lecture stricte des faits et de la procédure contradictoire.",
      "Respect des garanties (charte du contribuable vérifié).",
    ],
    proNotes: [
      "Timeline LPF : L.10 → échanges → L.55 proposition de rectification → recours.",
      "Doctrine de défense : preuves, bonne foi, proportionnalité des pénalités.",
    ],
  },
];

export function playbooksFor(
  kbIds: string[],
  audience: Audience,
  limit = 3,
  themeHints: string[] = [],
): Playbook[] {
  const set = new Set(kbIds);
  const themes = themeHints.map((t) => t.toLowerCase());
  const scored = PLAYBOOKS.map((pb) => {
    if (!pb.audiences.includes(audience)) return { pb, score: 0 };
    let score = pb.kbIds.filter((id) => set.has(id)).length * 3;
    for (const th of pb.themes) {
      for (const q of themes) {
        if (!q) continue;
        if (th.includes(q) || q.includes(th)) score += 2;
      }
    }
    return { pb, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const out: Playbook[] = [];
  const seen = new Set<string>();
  for (const { pb } of scored) {
    if (seen.has(pb.id)) continue;
    seen.add(pb.id);
    out.push(pb);
    if (out.length >= limit) break;
  }
  return out;
}
