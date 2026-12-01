"use client";

import { useEffect, useState } from "react";
import type { MarketingSettings } from "@/lib/types";
import { WelcomePopup } from "./WelcomePopup";
import { ExitIntentPopup } from "./ExitIntentPopup";
import { CartReminderPopup } from "./CartReminderPopup";

/** Le réglage arrive avec la page (voir layout) : aucun appel supplémentaire à chaque visite. */
export function MarketingProvider({ settings }: { settings: MarketingSettings | null }) {
  // Les fenêtres lisent le navigateur (stockage local, défilement) : elles n'apparaissent qu'une fois la page montée.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || !settings) return null;

  return (
    <>
      {settings.welcome_popup?.enabled && (
        <WelcomePopup config={settings.welcome_popup} />
      )}
      {settings.exit_intent?.enabled && (
        <ExitIntentPopup config={settings.exit_intent} />
      )}
      {settings.cart_reminder?.enabled && (
        <CartReminderPopup config={settings.cart_reminder} />
      )}
    </>
  );
}
