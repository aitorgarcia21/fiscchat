/**
 * Contrat de données partagé par toute l'équipe FiscChat.
 *
 * Ces interfaces sont la source de vérité échangée entre les rédacteurs
 * (fichiers JSON de src/data/kb/), le moteur de recherche (src/lib/search.ts)
 * et l'UI. Ne pas modifier sans accord de l'équipe.
 */

/** Référence vers une source officielle (impots.gouv.fr, Légifrance, BOFiP…). */
export interface Source {
  /** Libellé court de la source (ex. « BOFiP BOI-IR-LIQ-20-20-10 »). */
  label: string
  /** URL complète du texte officiel. */
  url: string
}

/** Entrée question/réponse de la base de connaissances. */
export interface KbEntry {
  /** Identifiant unique stable (ex. « ir-bareme-2026 »), utilisé par `related`. */
  id: string
  /** Titre court de la fiche. */
  title: string
  /** Mots-clés libres pour la recherche (synonymes, vocabulaire courant). */
  keywords: string[]
  /** Question type telle que l'utilisateur la poserait. */
  question: string
  /** Réponse en markdown (gras `**`, listes `-`, tableaux `|…|`). */
  answer: string
  /** Sources officielles citées en bas de fiche. */
  sources: Source[]
  /** Identifiants d'entrées liées (optionnel). */
  related?: string[]
}

/** Domaine fiscal complet (un fichier JSON = un domaine). */
export interface KbDomain {
  /** Identifiant court du domaine (ex. « ir », « tva »). */
  domain: string
  /** Libellé affichable (ex. « Impôt sur le revenu »). */
  label: string
  /** Date de dernière mise à jour (ISO, ex. « 2026-07-23 »). */
  updatedAt: string
  /** Entrées du domaine. */
  entries: KbEntry[]
}

/**
 * Entrée KB jointe à une réponse de l'assistant, avec le libellé affichable
 * de son domaine (format attendu par AnswerCard).
 */
export interface AttachedEntry {
  entry: KbEntry
  domain: string
}

/** Message du fil de conversation côté client. */
export interface ChatMessageData {
  /** Identifiant unique du message. */
  id: string
  /** Auteur du message : utilisateur ou assistant. */
  role: 'user' | 'assistant'
  /** Contenu markdown du message. */
  content: string
  /** Entrées KB ayant servi à formuler la réponse (rôle assistant). */
  entries?: AttachedEntry[]
  /** Horodatage en millisecondes (`Date.now()`). */
  timestamp: number
}
