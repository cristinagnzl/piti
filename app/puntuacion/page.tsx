"use client";

import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";
import { habitScore } from "@/lib/stats";

export default function Puntuacion() {
  const st = useStore();
  const close = useClose();
  const h = habitScore(st, st.settings.quitPorros ? st.sub : "tabaco");
  const rows = [
    ["Racha actual", h.parts.streakPart, 50, "Días seguidos sin fumar. Llega al máximo a los 90."],
    ["Días sin fumar", h.parts.cleanPart, 20, "Todos los días limpios, aunque haya habido deslices."],
    ["Constancia", h.parts.constPart, 20, "Cuántos de los últimos 30 días abriste Piti y apuntaste algo."],
    ["Ganas superadas", h.parts.cravPart, 10, "Cada ansia que aguantas suma medio punto."],
  ] as const;
  return (
    <Sheet label="Cómo se calcula" footer={<button type="button" onClick={close} style={btnDark}>Listo</button>}>
      <p className="eyebrow">{h.score} sobre 100</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 16px" }}><span className="hl">{h.label}</span></h1>
      {rows.map(([l, v, max, d], i) => (
        <div key={l} style={{ padding: "12px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800 }}><span>{l}</span><span>{Math.round(v)} / {max}</span></div>
          <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{d}</p>
        </div>
      ))}
      <p style={{ margin: "12px 4px 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>Un desliz no te deja a cero: solo reinicia la racha. Lo demás se queda.</p>
    </Sheet>
  );
}
