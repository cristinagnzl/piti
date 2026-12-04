"use client";

import { useState } from "react";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { setState, uid, useStore, Sub } from "@/lib/store";

const TRIGGERS = ["Con el café", "Después de comer", "Al salir", "Estrés", "Aburrimiento", "Por la noche", "Gente que fuma", "Trabajando"];

export default function ApuntarGanas() {
  const st = useStore();
  const close = useClose("/historial/");
  const [t, setT] = useState<string>(TRIGGERS[0]);
  const [mins, setMins] = useState(3);
  const kind: Sub = st.sub;
  const save = () => {
    setState((x) => ({ cravings: [...x.cravings, { id: uid(), ts: Date.now(), kind, outcome: "superada", trigger: t, mins }] }));
    close();
  };
  return (
    <Sheet label="Apuntar unas ganas" footer={<button type="button" onClick={save} style={btnDark}>Apuntar</button>}>
      <p className="eyebrow">Ganas que pasaron</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 16px" }}>Las has <span className="hl">superado</span></h1>
      <p style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 700 }}>¿Cuándo?</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {TRIGGERS.map((l) => {
          const on = l === t;
          return (
            <button key={l} type="button" aria-pressed={on} onClick={() => setT(l)} style={{ height: 40, padding: "0 16px", borderRadius: 999, border: 0, fontSize: 14, fontWeight: 700, cursor: "pointer", background: on ? "#1d1a17" : "var(--paper)", color: on ? "#f5f5f0" : "var(--ink)", boxShadow: on ? "none" : "inset 0 0 0 1.5px var(--line-strong)" }}>{l}</button>
          );
        })}
      </div>
      <p style={{ margin: "18px 0 10px", fontSize: 15, fontWeight: 700 }}>¿Cuánto duraron?</p>
      <div style={{ display: "flex", gap: 8 }}>
        {[1, 3, 5, 10].map((m) => (
          <button key={m} type="button" aria-pressed={m === mins} onClick={() => setMins(m)} style={{ flex: 1, height: 44, borderRadius: 14, border: 0, fontSize: 15, fontWeight: 800, cursor: "pointer", background: m === mins ? "#1d1a17" : "var(--paper-2)", color: m === mins ? "#f5f5f0" : "var(--ink)" }}>{m} min</button>
        ))}
      </div>
    </Sheet>
  );
}
