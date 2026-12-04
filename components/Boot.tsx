"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Theme } from "./Theme";
import { useStore } from "@/lib/store";
import { scheduleLocal } from "@/lib/notify";

export function Boot() {
  const st = useStore();
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    // Espera a leer el almacenamiento real antes de decidir.
    const raw = (() => {
      try {
        return localStorage.getItem("piti:v1");
      } catch {
        return null;
      }
    })();
    const onboarded = raw ? st.onboarded : false;
    const free = path.startsWith("/entrada") || path.startsWith("/tutorial");
    if (!onboarded && !free) router.replace("/entrada/");
  }, [st.onboarded, path, router]);

  useEffect(() => {
    if (!st.onboarded) return;
    let stop = scheduleLocal();
    const onVis = () => {
      stop();
      stop = scheduleLocal();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [st.onboarded, st.settings, st.slips.length, st.cravings.length]);

  return <Theme />;
}
