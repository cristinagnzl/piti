"use client";

import Link from "next/link";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";

const WHY: Record<string, string> = {
  "Dormir mejor": "Dormirte sin porro y descansar de verdad.",
  "Cabeza clara": "Despertar con la cabeza clara y recordar lo que haces.",
  "Pulmones": "Respirar hondo sin tos ni flemas.",
  "Piel y olor": "Que tus manos, tu pelo y tu casa no huelan a humo.",
  "Dinero": "Gastar en lo que eliges, no en lo que te pide el cuerpo.",
  "Libertad": "No organizar el día alrededor del siguiente.",
  "Salud a largo plazo": "Cuidar ahora el cuerpo que vas a tener dentro de veinte años.",
  "Coherencia profesional": "Vivir lo que acompañas a otros a conseguir.",
};

export default function Motivos() {
  const st = useStore();
  const close = useClose();
  return (
    <Sheet label="Tus motivos" footer={<button type="button" onClick={close} style={btnDark}>Seguir</button>}>
      <p className="eyebrow">Por qué lo haces</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 16px" }}>Tus <span className="hl">motivos</span></h1>
      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {st.settings.motivos.map((m, i) => (
          <li key={m} style={{ padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <span style={{ display: "block", fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>{m}</span>
            {WHY[m] && <span style={{ display: "block", marginTop: 4, fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{WHY[m]}</span>}
          </li>
        ))}
      </ol>
      <Link href="/ajustes/campo/?k=motivos" style={{ display: "flex", minHeight: 44, alignItems: "center", fontSize: 15, fontWeight: 700, color: "var(--olive-text)", textDecoration: "none" }}>Cambiar mis motivos</Link>
    </Sheet>
  );
}
