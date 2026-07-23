/**
 * Moteur de recherche 100 % client pour la base de connaissances fiscale.
 *
 * - Pur TypeScript, zéro dépendance, aucun accès réseau.
 * - Pipeline : normalisation (minuscules, suppression des accents via
 *   `normalize('NFD')`, retrait de la ponctuation) → tokenisation → retrait
 *   des stopwords français → stemming léger (suffixes courants).
 * - Index inversé construit paresseusement au premier appel, sur `allEntries()`.
 * - Scoring TF-IDF + bonus métier :
 *     · correspondance exacte du titre            → bonus additif
 *     · terme présent dans les `keywords`         → contribution × 2
 *     · terme présent dans la `question`          → contribution × 1,5
 *     · bigrammes de la requête retrouvés         → bonus additif par bigramme
 * - Les scores finaux sont normalisés (meilleur résultat = 1) ; les scores
 *   inférieurs à `SEUIL_MIN` sont ignorés.
 */

import type { KbEntry } from '../types/kb'
import { KB, allEntries } from './kb'

/** Résultat de recherche remonté à l'UI. */
export interface SearchResult {
  /** Entrée de la base de connaissances. */
  entry: KbEntry
  /** Label lisible du domaine (ex. « Impôt sur le revenu »), prêt à afficher. */
  domain: string
  /** Score normalisé entre SEUIL_MIN et 1 (le meilleur résultat vaut 1). */
  score: number
}

/* ------------------------------------------------------------------------ */
/* Constantes de scoring                                                     */
/* ------------------------------------------------------------------------ */

/** Seuil minimal après normalisation : en dessous, le résultat est ignoré. */
const SEUIL_MIN = 0.02
/** Bonus additif si la requête réduite égale exactement le titre réduit. */
const BONUS_TITRE_EXACT = 0.6
/** Bonus additif si la requête réduite est contenue dans le titre réduit. */
const BONUS_TITRE_CONTIENT = 0.3
/** Bonus additif par bigramme de la requête retrouvé dans le texte réduit. */
const BONUS_BIGRAMME = 0.15
/** Multiplicateur de contribution si le terme figure dans les keywords. */
const MULT_KEYWORDS = 2
/** Multiplicateur de contribution si le terme figure dans la question. */
const MULT_QUESTION = 1.5

/* ------------------------------------------------------------------------ */
/* Stopwords français                                                        */
/* ------------------------------------------------------------------------ */

/**
 * Liste complète de mots vides français (formes SANS accents : la comparaison
 * a lieu après normalisation). Articles, déterminants, pronoms, verbes
 * fréquents (être/avoir/faire/devoir/pouvoir/falloir), conjonctions,
 * prépositions, adverbes courants et mots interrogatifs.
 */
const STOPWORDS = new Set([
  // articles & déterminants
  'le', 'la', 'les', 'un', 'une', 'de', 'du', 'des', 'd', 'l', 'au', 'aux',
  'ce', 'cet', 'cette', 'ces', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son',
  'sa', 'ses', 'notre', 'nos', 'votre', 'vos', 'leur', 'leurs', 'chaque',
  'aucun', 'aucune', 'plusieurs', 'certain', 'certaine', 'certains',
  'certaines', 'tout', 'tous', 'toute', 'toutes', 'autre', 'autres', 'meme',
  'memes', 'tel', 'telle', 'tels', 'telles',
  // pronoms & interrogatifs
  'je', 'j', 'tu', 'il', 'elle', 'ils', 'elles', 'on', 'nous', 'vous', 'me',
  'm', 'te', 't', 'se', 's', 'moi', 'toi', 'lui', 'eux', 'soi', 'qui', 'que',
  'quoi', 'dont', 'ou', 'lequel', 'laquelle', 'lesquels', 'lesquelles',
  'auquel', 'auxquels', 'auxquelles', 'duquel', 'celui', 'celle', 'ceux',
  'celles', 'ceci', 'cela', 'ca', 'en', 'y', 'quel', 'quelle', 'quels',
  'quelles', 'quelque', 'quelques', 'comment', 'combien', 'pourquoi', 'quand',
  'est-ce', 'estce',
  // être / avoir / faire / devoir / pouvoir / falloir / aller
  'etre', 'suis', 'es', 'est', 'sommes', 'etes', 'sont', 'etais', 'etait',
  'etaient', 'ete', 'sera', 'serai', 'seront', 'serait', 'soit', 'soient',
  'avoir', 'ai', 'as', 'a', 'avons', 'avez', 'ont', 'avais', 'avait',
  'avaient', 'eu', 'aura', 'aurai', 'auront', 'aurait', 'ait', 'faire',
  'fait', 'faits', 'font', 'fais', 'faisons', 'faites', 'faisait', 'fera',
  'peut', 'peux', 'peuvent', 'pourrait', 'pourraient', 'pouvoir', 'doit',
  'doivent', 'devoir', 'devrait', 'devraient', 'faut', 'falloir', 'va',
  'vas', 'vont', 'aller',
  // conjonctions & connecteurs
  'et', 'mais', 'donc', 'or', 'ni', 'car', 'si', 'comme', 'lorsque',
  'puisque', 'quoique', 'afin', 'alors', 'ainsi', 'cependant', 'pourtant',
  'toutefois', 'neanmoins', 'ensuite', 'enfin', 'aussi', 'egalement',
  // prépositions
  'dans', 'sur', 'sous', 'par', 'pour', 'avec', 'sans', 'chez', 'vers',
  'entre', 'contre', 'depuis', 'pendant', 'avant', 'apres', 'jusque',
  'voici', 'voila', 'concernant', 'selon', 'malgre', 'sauf',
  // adverbes courants & négation
  'ne', 'n', 'pas', 'plus', 'moins', 'tres', 'bien', 'mal', 'trop', 'peu',
  'beaucoup', 'deja', 'encore', 'toujours', 'jamais', 'souvent', 'parfois',
  'ici', 'bas', 'haut', 'dedans', 'dehors', 'dessus', 'dessous', 'ailleurs',
  'seulement', 'vraiment', 'non', 'oui', 'plutot', 'environ', 'presque',
])

/* ------------------------------------------------------------------------ */
/* Normalisation, tokenisation, stemming                                     */
/* ------------------------------------------------------------------------ */

/**
 * Normalise un texte : minuscules, ligatures décomposées, accents supprimés
 * via `normalize('NFD')`, ponctuation (apostrophes comprises) remplacée par
 * des espaces. Ne conserve que `[a-z0-9]` — les chiffres sont gardés car ils
 * portent du sens en fiscalité (ex. « 2042 », « 2026 »).
 */
function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // diacritiques combinants (U+0300–U+036F)
    .replace(/[^a-z0-9]+/g, ' ') // ponctuation → espace
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Tokens « utiles » d'un texte : normalisés, stopwords retirés, non stemmés.
 * Servent à la fois au texte réduit (bigrammes / titre exact) et, après
 * stemming, aux fréquences de termes.
 */
function tokensUtiles(texte: string): string[] {
  return normaliser(texte)
    .split(' ')
    .filter((t) => t.length > 0 && !STOPWORDS.has(t))
}

/**
 * Suffixes courants, du plus long au plus court. Le « e » final s'ajoute à la
 * liste de la mission pour aligner les paires singulier/pluriel
 * (ex. « taxe »/« taxes » → « tax »).
 */
const SUFFIXES = [
  'ements',
  'ement',
  'ations',
  'ation',
  'ions',
  'ment',
  'es',
  'e',
  's',
] as const

/**
 * Stemming léger : retrait d'un suffixe courant, deux passes maximum
 * (ex. « éléments » → « element » → « ele ») afin d'aligner singulier et
 * pluriel sur le même radical. Garde-fous : radical d'au moins 3 caractères
 * et tokens de plus de 3 caractères, pour ne pas massacrer les mots courts
 * (« tva », « is », « ir » restent intacts).
 */
function stem(token: string): string {
  let t = token
  for (let passe = 0; passe < 2 && t.length > 3; passe++) {
    let change = false
    for (const suf of SUFFIXES) {
      if (t.endsWith(suf) && t.length - suf.length >= 3) {
        t = t.slice(0, t.length - suf.length)
        change = true
        break
      }
    }
    if (!change) break
  }
  return t
}

/* ------------------------------------------------------------------------ */
/* Index inversé (construction paresseuse)                                   */
/* ------------------------------------------------------------------------ */

/** Document indexé : une entrée KB + ses structures de recherche. */
interface DocIndexe {
  entry: KbEntry
  /** Label du domaine, prêt pour l'affichage. */
  domaine: string
  /** Nombre total de termes stemmés du document (≥ 1). */
  longueur: number
  /** Fréquences brutes par terme stemmé (titre + keywords + question + answer). */
  tf: Map<string, number>
  /** Termes stemmés présents dans le titre. */
  stemsTitre: Set<string>
  /** Termes stemmés présents dans les keywords. */
  stemsKeywords: Set<string>
  /** Termes stemmés présents dans la question. */
  stemsQuestion: Set<string>
  /** Titre normalisé, stopwords retirés, non stemmé (test « titre exact »). */
  titreReduit: string
  /** Texte complet réduit (bigrammes). */
  texteReduit: string
}

interface IndexRecherche {
  docs: DocIndexe[]
  /** Nombre de documents contenant chaque terme stemmé. */
  df: Map<string, number>
  nbDocs: number
}

/** Cache module : l'index n'est construit qu'une fois, au premier appel. */
let index: IndexRecherche | null = null

function construireIndex(): IndexRecherche {
  const docs: DocIndexe[] = []
  const df = new Map<string, number>()

  for (const { entry, domain } of allEntries()) {
    // Casts souples : un champ manquant dans un JSON ne casse pas l'index.
    const titre = entry?.title ?? ''
    const keywords = Array.isArray(entry?.keywords) ? entry.keywords.join(' ') : ''
    const question = entry?.question ?? ''
    const reponse = entry?.answer ?? ''

    const tokensTitre = tokensUtiles(titre)
    const tokensKeywords = tokensUtiles(keywords)
    const tokensQuestion = tokensUtiles(question)
    const tokensReponse = tokensUtiles(reponse)
    const tous = [
      ...tokensTitre,
      ...tokensKeywords,
      ...tokensQuestion,
      ...tokensReponse,
    ]

    // Fréquences de termes (stems) sur l'ensemble du document.
    const tf = new Map<string, number>()
    for (const tok of tous) {
      const s = stem(tok)
      tf.set(s, (tf.get(s) ?? 0) + 1)
    }
    // Document frequency : une occurrence par document et par terme.
    for (const s of tf.keys()) df.set(s, (df.get(s) ?? 0) + 1)

    docs.push({
      entry,
      domaine: domain?.label ?? domain?.domain ?? '',
      longueur: Math.max(tous.length, 1),
      tf,
      stemsTitre: new Set(tokensTitre.map(stem)),
      stemsKeywords: new Set(tokensKeywords.map(stem)),
      stemsQuestion: new Set(tokensQuestion.map(stem)),
      titreReduit: tokensTitre.join(' '),
      texteReduit: tous.join(' '),
    })
  }

  return { docs, df, nbDocs: docs.length }
}

/** Renvoie l'index, en le construisant paresseusement si besoin. */
function obtenirIndex(): IndexRecherche {
  if (!index) index = construireIndex()
  return index
}

/* ------------------------------------------------------------------------ */
/* Scoring                                                                   */
/* ------------------------------------------------------------------------ */

/**
 * Score brut d'un document pour une requête déjà tokenisée :
 * TF-IDF (tf normalisé par la longueur du doc × idf logarithmique), avec
 * multiplicateurs keywords/question et bonus titre exact / bigrammes.
 */
function scorerDoc(
  idx: IndexRecherche,
  doc: DocIndexe,
  stemsRequete: string[],
  bigrammes: string[],
  requeteReduite: string,
): number {
  let score = 0

  // Chaque terme de la requête ne compte qu'une fois (pas de double bonus
  // si l'utilisateur répète un mot).
  const vus = new Set<string>()
  for (const q of stemsRequete) {
    if (vus.has(q)) continue
    vus.add(q)

    const freq = doc.tf.get(q)
    if (!freq) continue

    const idf = Math.log(1 + idx.nbDocs / (idx.df.get(q) ?? 1))
    let contribution = (freq / doc.longueur) * idf
    if (doc.stemsKeywords.has(q)) contribution *= MULT_KEYWORDS
    else if (doc.stemsQuestion.has(q)) contribution *= MULT_QUESTION
    score += contribution
  }

  // Les bonus ne s'appliquent qu'aux documents déjà pertinents (au moins un
  // terme de la requête trouvé).
  if (score > 0) {
    if (requeteReduite.length > 0 && doc.titreReduit === requeteReduite) {
      score += BONUS_TITRE_EXACT
    } else if (
      requeteReduite.length > 3 &&
      doc.titreReduit.includes(requeteReduite)
    ) {
      score += BONUS_TITRE_CONTIENT
    }
    for (const b of bigrammes) {
      if (doc.texteReduit.includes(b)) score += BONUS_BIGRAMME
    }
  }

  return score
}

/* ------------------------------------------------------------------------ */
/* API publique                                                              */
/* ------------------------------------------------------------------------ */

/**
 * Recherche les entrées les plus pertinentes pour une requête en langage
 * naturel. Retourne au plus `limit` résultats triés par score décroissant,
 * normalisés (le meilleur vaut 1), les scores < 0,02 étant ignorés.
 * Une requête vide (ou sans aucun token) retourne `[]`.
 */
export function searchKb(query: string, limit = 5): SearchResult[] {
  if (!query || query.trim().length === 0) return []
  const idx = obtenirIndex()

  const tokensBruts = normaliser(query)
    .split(' ')
    .filter((t) => t.length > 0)
  if (tokensBruts.length === 0) return []

  // Retrait des stopwords ; si la requête n'en contient QUE, on les conserve
  // tous pour ne pas retourner vide sur une formulation très courte.
  let tokens = tokensBruts.filter((t) => !STOPWORDS.has(t))
  if (tokens.length === 0) tokens = tokensBruts

  const stems = tokens.map(stem)
  const requeteReduite = tokens.join(' ')
  const bigrammes: string[] = []
  for (let i = 0; i < tokens.length - 1; i++) {
    bigrammes.push(`${tokens[i]} ${tokens[i + 1]}`)
  }

  const resultats: SearchResult[] = []
  for (const doc of idx.docs) {
    const score = scorerDoc(idx, doc, stems, bigrammes, requeteReduite)
    if (score > 0) {
      resultats.push({ entry: doc.entry, domain: doc.domaine, score })
    }
  }
  if (resultats.length === 0) return []

  // Tri, normalisation (meilleur = 1), seuil minimal, limite.
  resultats.sort((a, b) => b.score - a.score)
  const max = resultats[0].score
  return resultats
    .map((r) => ({ ...r, score: r.score / max }))
    .filter((r) => r.score >= SEUIL_MIN)
    .slice(0, limit)
}

/**
 * Questions suggérées pour l'écran d'accueil : les questions les plus
 * générales, à raison d'une par domaine (hypothèse : les rédacteurs ordonnent
 * leurs entrées de la plus générale à la plus spécifique, on prend donc la
 * première entrée dotée d'une question de chaque domaine).
 */
export function getSuggestedQuestions(
  count = 6,
): { domain: string; question: string }[] {
  const suggestions: { domain: string; question: string }[] = []
  for (const domaine of KB) {
    if (suggestions.length >= count) break
    const premiere = (domaine?.entries ?? []).find(
      (e) => typeof e?.question === 'string' && e.question.trim().length > 0,
    )
    if (premiere) {
      suggestions.push({
        domain: domaine?.label ?? domaine?.domain ?? '',
        question: premiere.question,
      })
    }
  }
  return suggestions
}
