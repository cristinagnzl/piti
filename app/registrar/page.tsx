"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { setState, uid, useStore, Sub } from "@/lib/store";
import { eur, notSmoked, unitPrice } from "@/lib/calc";

const TRIGGERS = ["Café", "Después de comer", "Salir", "Estrés", "Aburrimiento", "Por la noche", "Gente que fuma", "Trabajar", "Tras discutir"];

export default function Registrar() {
  const st = useStore();
  const close = useClose();
  const router = useRouter();
  const [kind, setKind] = useState<Sub>(st.settings.quitPorros ? st.sub : "tabaco");
  const [n, setN] = useState(1);
  const [t, setT] = useState<string | null>(null);
  const isP = kind === "porro";
  const heap = notSmoked(st, kind);

  const save = () => {
    setState((x) => ({
      slips: [...x.slips, { id: uid(), ts: Date.now(), kind, qty: n, trigger: t || undefined }],
    }));
    router.replace(`/desliz/?k=${kind}`);
  };

  const seg = (k: Sub, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={kind === k}
      onClick={() => setKind(k)}
      style={{ height: 36, minWidth: 120, border: 0, borderRadius: 999, fontSize: 14, fontWeight: 700, cursor: "pointer", background: kind === k ? "var(--paper)" : "transparent", color: kind === k ? "var(--ink)" : "var(--ink-body)", boxShadow: kind === k ? "0 1px 0 rgba(255,255,255,0.75) inset, 0 4px 10px -6px rgba(29,26,23,0.5)" : "none" }}
    >
      {label}
    </button>
  );
  const round: React.CSSProperties = { width: 48, height: 48, border: 0, borderRadius: "50%", background: "var(--paper)", fontSize: 24, fontWeight: 600, color: "var(--ink)", cursor: "pointer" };

  return (
    <Sheet
      label="Apuntar un desliz"
      footer={
        <button type="button" onClick={save} style={btnDark}>
          Apuntar
        </button>
      }
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <button type="button" onClick={close} style={{ minHeight: 44, border: 0, background: "none", padding: 0, fontSize: 16, fontWeight: 600, color: "var(--ink-body)", cursor: "pointer" }}>
          Cancelar
        </button>
      </div>
      <p className="eyebrow">Sin juicios. Solo el registro.</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 14px" }}>Apuntar un desliz</h1>
      <div role="tablist" aria-label="Qué fumaste" style={{ display: "inline-flex", gap: 2, padding: 3, borderRadius: 999, background: "rgba(29,26,23,0.08)" }}>
        {seg("porro", "Porro")}
        {seg("tabaco", "Liado")}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16, padding: 10, borderRadius: 20, background: "var(--paper-2)" }}>
        <button type="button" aria-label="Uno menos" onClick={() => setN(Math.max(1, n - 1))} style={round}>−</button>
        <span style={{ display: "inline-flex", alignItems: "baseline", gap: 8 }} aria-live="polite">
          <span style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1 }}>{n}</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{isP ? (n === 1 ? "porro" : "porros") : n === 1 ? "liado" : "liados"}</span>
        </span>
        <button type="button" aria-label="Uno más" onClick={() => setN(Math.min(20, n + 1))} style={round}>+</button>
      </div>
      <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--ink-body)" }}>
        {isP
          ? `Cada porro lleva un cigarrillo entero de nicotina y cuesta unos ${eur(unitPrice(st.settings, "porro"))}.`
          : `Cada liado cuesta unos ${eur(unitPrice(st.settings, "tabaco"))}.`}
      </p>
      <p style={{ margin: "18px 0 10px", fontSize: 15, fontWeight: 700 }}>¿Qué lo disparó?</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {TRIGGERS.map((l) => {
          const on = l === t;
          return (
            <button
              key={l}
              type="button"
              aria-pressed={on}
              onClick={() => setT(on ? null : l)}
              style={{ height: 40, padding: "0 16px", borderRadius: 999, border: 0, fontSize: 14, fontWeight: 700, cursor: "pointer", background: on ? "#1d1a17" : "var(--paper)", color: on ? "#f5f5f0" : "var(--ink)", boxShadow: on ? "none" : "inset 0 0 0 1.5px var(--line-strong)" }}
            >
              {l}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 18, padding: "14px 16px", borderRadius: 18, background: "var(--olive-soft)" }}>
        <p className="eyebrow">Después de apuntarlo</p>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.4 }}>
          Tu montón no se vacía: {heap === 1 ? "el que tienes sigue ahí" : `los ${heap} siguen ahí`}. Te propongo un plan corto para las próximas 24 horas.
        </p>
      </div>
    </Sheet>
  );
}
