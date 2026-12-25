// Erreur indiquant que la taille des données envoyées est trop grande.
export class PayloadTooLargeError extends Error {}

/**
 * Lit le corps d'une requête JSON et arrête la lecture
 * dès que la taille maximale autorisée est dépassée.
 */
export async function readLimitedJson(
  request: Request,
  maximumBytes: number
): Promise<unknown> {

  // Récupère la taille annoncée dans les en-têtes de la requête.
  const declared = Number(
    request.headers.get("content-length") ?? 0
  );

  // Si la taille annoncée dépasse la limite, déclenche une erreur.
  if (Number.isFinite(declared) && declared > maximumBytes) {
    throw new PayloadTooLargeError();
  }

  // Récupère le lecteur du corps de la requête.
  const reader = request.body?.getReader();

  // Permet de convertir les données reçues en texte.
  const decoder = new TextDecoder();

  // Compteur du nombre d'octets reçus.
  let received = 0;

  // Stocke progressivement le texte reçu.
  let text = "";

  // Lit les données tant que le lecteur existe.
  while (reader) {

    const { done, value } = await reader.read();

    // Si la lecture est terminée, on arrête.
    if (done) break;

    // Ajoute la taille des nouvelles données reçues.
    received += value.byteLength;

    // Si la limite maximale est dépassée :
    if (received > maximumBytes) {

      // Arrête la lecture des données.
      await reader.cancel();

      // Déclenche une erreur.
      throw new PayloadTooLargeError();
    }

    // Convertit les données reçues en texte.
    text += decoder.decode(value, { stream: true });
  }

  // Termine le décodage et transforme le texte en objet JSON.
  return JSON.parse(text + decoder.decode());
}
