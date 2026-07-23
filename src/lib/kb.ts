/**
 * Point d'accès unique à la base de connaissances fiscale (KB).
 *
 * Les 6 domaines sont des modules TypeScript typés (`KbDomain`), importés
 * statiquement : ils sont bundlés par Vite au build, donc aucune requête
 * réseau — tout reste dans le navigateur.
 *
 * Note : les données ont été converties de JSON vers .ts typé — l'inférence
 * de types littéraux de gros JSON figeait le compilateur TypeScript.
 */

import type { KbDomain, KbEntry } from '../types/kb'

import ir from '../data/kb/ir'
import is from '../data/kb/is'
import tva from '../data/kb/tva'
import patrimoine from '../data/kb/patrimoine'
import controle from '../data/kb/controle'
import bofip from '../data/kb/bofip'

/**
 * Les 6 domaines de la base, dans l'ordre d'affichage.
 *
 * Cast souple : on fait confiance au contrat partagé (`KbDomain`) sans
 * validation stricte — si un champ manque dans un JSON, les lectures
 * ci-dessous renvoient des valeurs de repli au lieu de lever une erreur.
 */
export const KB: KbDomain[] = [
  ir,
  is,
  tva,
  patrimoine,
  controle,
  bofip,
] as unknown as KbDomain[]

/**
 * Toutes les entrées de tous les domaines, mises à plat,
 * chacune accompagnée de son domaine d'origine.
 */
export function allEntries(): { entry: KbEntry; domain: KbDomain }[] {
  const toutes: { entry: KbEntry; domain: KbDomain }[] = []
  for (const domain of KB) {
    // Garde-fou : un domaine sans `entries` (ou un JSON partiel) ne casse rien.
    for (const entry of domain?.entries ?? []) {
      if (entry) toutes.push({ entry, domain })
    }
  }
  return toutes
}

/**
 * Recherche d'une entrée par identifiant unique.
 * Utile pour les références croisées (`related`) et les liens profonds.
 */
export function getEntryById(
  id: string,
): { entry: KbEntry; domain: KbDomain } | undefined {
  if (!id) return undefined
  for (const { entry, domain } of allEntries()) {
    if (entry?.id === id) return { entry, domain }
  }
  return undefined
}
