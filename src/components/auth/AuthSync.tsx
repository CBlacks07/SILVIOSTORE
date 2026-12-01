"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";

const AUTH_EVENT_KEY = "silvio-auth:event";
const CHECKED_KEY = "silvio-auth:checked";

/** Vrai si ce navigateur peut avoir une session : repère présent, ou jamais encore vérifié. */
function mayBeSignedIn(): boolean {
  if (document.cookie.split("; ").some((c) => c.startsWith("silvio_auth="))) return true;
  try { return !localStorage.getItem(CHECKED_KEY); } catch { return true; }
}

export function AuthSync() {
  const router = useRouter();
  const setOwner = useCart((s) => s.setOwner);

  useEffect(() => {
    let alive = true;

    async function syncSession() {
      if (!mayBeSignedIn()) { setOwner("guest"); return; }
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok || !alive) return;
        const data = await res.json();
        setOwner(data?.userId || "guest");
        try { localStorage.setItem(CHECKED_KEY, "1"); } catch {}
      } catch {}
    }

    syncSession();

    function onStorage(e: StorageEvent) {
      if (e.key !== AUTH_EVENT_KEY) return;
      syncSession();
      router.refresh();
    }

    window.addEventListener("storage", onStorage);
    return () => {
      alive = false;
      window.removeEventListener("storage", onStorage);
    };
  }, [router, setOwner]);

  return null;
}

