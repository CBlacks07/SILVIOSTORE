import { revalidatePath } from "next/cache";

/** Les pages de la boutique sont reconstruites au plus une fois par heure (temps de calcul) ; après un changement fait
 *  dans l'administration, on demande leur reconstruction tout de suite. */
export function refreshStorefront() {
  revalidatePath("/", "layout");
}

/** Après une commande ou un paiement : le stock affiché sur l'accueil a changé. */
export function refreshHome() {
  revalidatePath("/");
}
