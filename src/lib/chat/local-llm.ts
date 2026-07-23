/**
 * Interface réservée pour un modèle local (WebLLM / Transformers.js).
 *
 * Contrat : le modèle ne doit **jamais** inventer de règle fiscale.
 * Il ne peut que reformuler un brouillon déjà ancré (composeAnswer) ou
 * résumer des passages fournis dans `groundedContext`.
 *
 * Statut : stub — pas de chargement de modèle pour l’instant (bundle léger).
 */

export interface LocalLlmRequest {
  /** Instruction système stricte (ancrage). */
  system: string;
  /** Message utilisateur. */
  user: string;
  /** Passages / fiches déjà récupérés (seul matériau autorisé). */
  groundedContext: string;
}

export interface LocalLlmResult {
  text: string;
  usedModel: boolean;
  modelId: string | null;
}

const SYSTEM_GROUNDED = [
  "Tu es FiscChat, assistant d'information sur la fiscalité française.",
  "Tu ne dois utiliser QUE les faits présents dans le contexte fourni.",
  "Si une info manque, dis-le et pose une question de clarification.",
  "Cite les références CGI / BOFiP présentes dans le contexte.",
  "Ne calcule pas d'impôt chiffré hors exemples déjà dans le contexte.",
  "Réponds en français, clair et structuré.",
].join(" ");

/**
 * Reformulation locale optionnelle.
 * Aujourd’hui : no-op (retourne le brouillon tel quel).
 * Plus tard : WebLLM (ex. Phi-3 / Qwen mini) contraint au contexte.
 */
export async function rewriteWithLocalLlm(
  draftMarkdown: string,
  groundedContext: string,
  _userText: string,
): Promise<LocalLlmResult> {
  void groundedContext;
  void SYSTEM_GROUNDED;
  // Pas de modèle chargé : on conserve la composition déterministe.
  return {
    text: draftMarkdown,
    usedModel: false,
    modelId: null,
  };
}

/** Indique si un runtime WebGPU / modèle local est disponible. */
export function isLocalLlmAvailable(): boolean {
  return false;
}
