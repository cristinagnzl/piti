"use client";

import Link from "next/link";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";
import { nextRisk, notSmoked, fmtIn } from "@/lib/calc";

export default function Desliz() {
  const st = useStore();
  const close = useClose();
  const last = st.slips[st.slips.length - 1];
  const kind = last?.kind || "porro";
  const heap = notSmoked(st, kind);
  const r = nextRisk(st);
  const steps = [
    "Tira o aparta lo que te quede a mano ahora mismo.",
    r ? `Tu próxima hora difícil es «${r.label.toLowerCase()}», ${fmtIn(r.inMin)}. Ten algo preparado para entonces.` : "Piensa cuál será tu próximo momento difícil y qué harás.",
    last?.trigger ? `Lo disparó «${last.trigger.toLowerCase()}». La próxima vez, haz la ola de 3 minutos antes de decidir.` : "Si llega otra vez el ansia, haz la ola de 3 minutos antes de decidir.",
    "Esta noche, cierra el día: un desliz es un dato, no una recaída.",
  ];
  return (
    <Sheet
      label="Plan para las próximas 24 horas"
      footer={
        <>
          <button type="button" onClick={close} style={btnDark}>
            Seguir
          </button>
          <Link href="/ansia/" replace style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: "var(--ink-body)", textDecoration: "none" }}>
            Tengo ganas ahora
          </Link>
        </>
      }
    >
      <p className="eyebrow">Apuntado</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 10px" }}>
        Las próximas <span className="hl">24 horas</span>
      </h1>
      <p style={{ margin: "0 0 16px", fontSize: 15, lineHeight: 1.4, color: "var(--ink-body)" }}>
        Tu montón sigue ahí: {heap} {kind === "porro" ? "porros" : "liados"} que no fumaste. Lo que cuenta ahora es lo siguiente.
      </p>
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
        {steps.map((s, i) => (
          <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 14px", borderRadius: 18, background: "var(--paper-2)" }}>
            <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: "#1d1a17", color: "#f5f5f0", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)", fontSize: 12 }}>{i + 1}</span>
            <span style={{ fontSize: 15, lineHeight: 1.4 }}>{s}</span>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
