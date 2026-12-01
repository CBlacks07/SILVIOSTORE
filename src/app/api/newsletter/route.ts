import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { sendNewsletterWelcome } from "@/lib/email";
import { getSetting } from "@/lib/settings";
import { rateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  // Cette route envoie un e-mail à une adresse choisie par l'appelant : elle doit être limitée.
  if (!rateLimit(`newsletter:${getIp(req)}`, 3, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Trop de demandes. Réessayez dans 10 minutes." }, { status: 429 });
  }

  try {
    const { email, source, website, t } = await req.json();
    // Anti-robot : champ piège rempli, ou envoi moins de 2 s après l'affichage de la fenêtre. Réponse de succès, rien n'est enregistré.
    if (website || !Number.isFinite(Number(t)) || Date.now() - Number(t) < 2000) {
      return NextResponse.json({ ok: true });
    }
    if (!email || typeof email !== "string") {
      return NextResponse.json({ ok: false, error: "Email requis" }, { status: 400 });
    }
    const emailTrimmed = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailTrimmed.length > 200 || !emailRegex.test(emailTrimmed)) {
      return NextResponse.json({ ok: false, error: "Email invalide" }, { status: 400 });
    }

    const added = await sql`
      INSERT INTO newsletter_emails (email, source)
      VALUES (${emailTrimmed}, ${String(source || "welcome_popup").slice(0, 50)})
      ON CONFLICT (email) DO NOTHING
      RETURNING email
    `;

    // Bienvenue envoyée à la première inscription seulement (au mieux) : jamais en boucle à la même adresse.
    if (added.length) {
      try {
        const marketing = await getSetting("marketing");
        await sendNewsletterWelcome(emailTrimmed, marketing.welcome_popup.promo_code);
      } catch {}
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("newsletter error", e);
    return NextResponse.json({ ok: false, error: "Erreur interne" }, { status: 500 });
  }
}
