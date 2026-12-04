"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { SKIES, skyFor, SkyId } from "@/lib/sky";

export function useNow(ms = 30000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    const vis = () => document.visibilityState === "visible" && setNow(Date.now());
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [ms]);
  return now;
}

/** Pone el cielo de la hora y el tema (día/noche) en <html>. */
export function Theme({ force }: { force?: SkyId }) {
  const st = useStore();
  const now = useNow(60000);
  useEffect(() => {
    const id = force || skyFor(new Date(now));
    const sky = SKIES[id];
    const r = document.documentElement;
    r.style.setProperty("--sky-top", sky.top);
    r.style.setProperty("--sky-mid", sky.mid);
    r.style.setProperty("--sky-low", sky.low);
    const pref = st.settings.apariencia;
    const night = pref === "noche" || (pref === "auto" && id === "night");
    r.dataset.theme = night ? "noche" : "dia";
    r.dataset.sky = id;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", night ? "#1f3a4a" : sky.top);
  }, [now, force, st.settings.apariencia]);
  return null;
}
