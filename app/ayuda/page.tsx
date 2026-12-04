"use client";

import Link from "next/link";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { EXERCISES } from "@/lib/plan";

const QUICK = [
  { t: "Agua fría", d: "Un vaso entero, a sorbos lentos." },
  { t: "Cambia de sitio", d: "Sal de la habitación donde estás ahora." },
  { t: "Manos ocupadas", d: "Un boli, una goma, fregar un vaso." },
  { t: "Diez minutos", d: "Dite: «Lo decido en 10 minutos». Pon un temporizador." },
  { t: "Escribe a alguien", d: "No hace falta contar nada. Solo hablar de otra cosa." },
];

export default function Ayuda() {
  const close = useClose("/ansia/");
  const ex = EXERCISES.filter((e) => e.group === "ansia").slice(0, 4);
  return (
    <Sheet label="Más ayuda" footer={<button type="button" onClick={close} style={btnDark}>Volver a la ola</button>}>
      <p className="eyebrow">Mientras pasa</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 14px" }}>Más <span className="hl">ayuda</span></h1>
      {QUICK.map((q, i) => (
        <div key={q.t} style={{ padding: "12px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
          <span style={{ display: "block", fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>{q.t}</span>
          <span style={{ display: "block", marginTop: 3, fontSize: 14, color: "var(--ink-body)" }}>{q.d}</span>
        </div>
      ))}
      <p className="eyebrow" style={{ marginTop: 18 }}>Ejercicios de 5 min</p>
      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
        {ex.map((e) => (
          <Link key={e.id} href={`/plan/ejercicio/${e.id}/`} style={{ display: "block", padding: "12px 14px", borderRadius: 16, background: "var(--paper-2)", textDecoration: "none", color: "var(--ink)" }}>
            <span style={{ display: "block", fontSize: 16, fontWeight: 800 }}>{e.title}</span>
            <span style={{ display: "block", marginTop: 2, fontSize: 13, color: "var(--ink-body)" }}>{e.why}</span>
          </Link>
        ))}
      </div>
      <p style={{ margin: "16px 4px 0", fontSize: 13, lineHeight: 1.4, color: "var(--ink-body)" }}>Si lo que sientes es mucho más que ganas de fumar, llama al 024 (atención a la conducta suicida) o al 112.</p>
    </Sheet>
  );
}
